const MENU_ITEMS = [
  { id: 'text', title: 'Copy as text context' },
  { id: 'html', title: 'Copy as HTML context' },
];

chrome.runtime.onInstalled.addListener(async () => {
  await chrome.contextMenus.removeAll();
  for (const item of MENU_ITEMS) {
    chrome.contextMenus.create({ ...item, contexts: ['selection'] });
  }
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  try {
    const content = await getSelection(info, tab);
    if (!content) throw new Error('Could not read the selection');

    await navigator.clipboard.writeText(formatContext(tab?.url ?? info.pageUrl, content));
    await flashBadge(tab, '✓', '#16a34a');
  } catch (error) {
    console.error('[Context Grabber]', error);
    await flashBadge(tab, '!', '#dc2626');
  }
});

async function getSelection(info, tab) {
  const format = info.menuItemId;
  let content;

  try {
    const [injection] = await chrome.scripting.executeScript({
      target: { tabId: tab.id, frameIds: [info.frameId ?? 0] },
      func: readSelection,
      args: [format],
    });
    content = injection?.result;
  } catch (error) {
    // Chrome blocks script injection in the PDF viewer, chrome:// pages and cross-origin iframes.
    if (format === 'html') throw error;
  }

  // selectionText loses line breaks, so it is only a last resort.
  return content || (format === 'text' ? info.selectionText : '');
}

function formatContext(url, content) {
  // If the content already contains ```, use a longer fence so it doesn't close early.
  const longestRun = Math.max(0, ...(content.match(/`+/g) ?? []).map((run) => run.length));
  const fence = '`'.repeat(longestRun >= 3 ? longestRun + 1 : 3);

  return `${url}\n${fence}\n${content}\n${fence}`;
}

async function flashBadge(tab, text, color) {
  const tabId = tab?.id;
  try {
    await chrome.action.setBadgeBackgroundColor({ tabId, color });
    await chrome.action.setBadgeText({ tabId, text });
    setTimeout(() => chrome.action.setBadgeText({ tabId, text: '' }).catch(() => {}), 1500);
  } catch {
    // The tab was closed; there is nothing to show.
  }
}

// Runs inside the page: it cannot use anything defined outside this function.
function readSelection(format) {
  const trimBlankLines = (text) => text.replace(/^(?:[^\S\n]*\n)+/, '').trimEnd();

  const field = document.activeElement;
  if (field?.matches('input, textarea') && field.selectionStart !== field.selectionEnd) {
    return format === 'html'
      ? field.outerHTML
      : trimBlankLines(field.value.slice(field.selectionStart, field.selectionEnd));
  }

  const selection = window.getSelection();
  if (!selection.rangeCount || selection.isCollapsed) return '';

  return format === 'html'
    ? rangeToHtml(selection.getRangeAt(0).cloneRange())
    : trimBlankLines(selection.toString());

  function rangeToHtml(range) {
    dropEmptyEdges(range);

    const common = range.commonAncestorContainer;
    let ancestor = common.nodeType === Node.ELEMENT_NODE ? common : common.parentElement;
    let content = range.cloneContents();

    const wrap = (element) => {
      const shell = element.cloneNode(false);
      shell.append(content);
      content = shell;
    };

    // cloneContents() leaves out the common ancestor: selecting a whole table
    // would return bare <thead> and <tbody> elements, without their <table>.
    if (ancestor && common !== ancestor && coversAllText(range, ancestor)) {
      wrap(ancestor);
    } else if (ancestor?.matches('table, thead, tbody, tfoot, tr')) {
      const table = ancestor.closest('table');
      for (; ancestor && ancestor !== table; ancestor = ancestor.parentElement) wrap(ancestor);
      if (table) wrap(table);
    } else if (ancestor?.matches('ul, ol, dl')) {
      wrap(ancestor);
    } else if (
      ancestor?.matches(':not(html, body)') &&
      !isPlainWrapper(ancestor) &&
      coversAllText(range, ancestor)
    ) {
      wrap(ancestor);
    }

    let container = document.createElement('div');
    container.append(content);

    // If the selection ran slightly past a table, drop the <div>s that only wrap it.
    while (
      isPlainWrapper(container) &&
      container.firstElementChild.matches('div') &&
      isPlainWrapper(container.firstElementChild)
    ) {
      container = container.firstElementChild;
    }
    return container.innerHTML.trim();
  }

  // A triple click ends the selection at the start of the next block;
  // without this adjustment that block would be copied too, empty.
  function dropEmptyEdges(range) {
    while (range.endOffset === 0 && !range.endContainer.contains(range.startContainer)) {
      range.setEndBefore(range.endContainer);
    }
    const length = (node) => node.childNodes.length || (node.data?.length ?? 0);
    while (
      range.startOffset === length(range.startContainer) &&
      !range.startContainer.contains(range.endContainer)
    ) {
      range.setStartAfter(range.startContainer);
    }
  }

  function coversAllText(range, element) {
    const normalize = (text) => text.replace(/\s+/g, '');
    return normalize(range.toString()) === normalize(element.textContent);
  }

  // A container with a single child and no text of its own adds no context.
  function isPlainWrapper(element) {
    const hasOwnText = [...element.childNodes].some(
      (node) => node.nodeType === Node.TEXT_NODE && node.data.trim(),
    );
    return element.childElementCount === 1 && !hasOwnText;
  }
}
