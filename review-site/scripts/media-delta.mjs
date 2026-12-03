/** Return current media keys that are absent from or differ from the baseline. */
export function computeMediaDelta(currentAssets, previousAssets = null) {
  return Object.keys(currentAssets).filter(key => {
    if (!previousAssets || !Object.hasOwn(previousAssets, key)) return true;
    const current = currentAssets[key];
    const previous = previousAssets[key];
    return current.sha256 !== previous.sha256 || current.bytes !== previous.bytes;
  });
}
