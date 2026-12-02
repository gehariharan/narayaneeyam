// Editorial review titles live with stanza content so they can change without
// changing visual-plan bytes that are pinned by image-review evidence.
export function reviewTitle(stanza, plannedTitle) {
  return typeof stanza?.review_title === 'string' && stanza.review_title.trim()
    ? stanza.review_title.trim()
    : plannedTitle || '';
}
