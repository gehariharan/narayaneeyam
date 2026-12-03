export const DELTA_UPLOAD_STRATEGY = 'delta-v1';

export function supportsMediaDelta(bundleData) {
  return bundleData?.media_upload_strategy === DELTA_UPLOAD_STRATEGY;
}

/** Return current media keys that need uploading for a first or delta-aware baseline. */
export function computeMediaDelta(currentAssets, previousAssets = null, previousBundleData = null) {
  if (!previousAssets || !supportsMediaDelta(previousBundleData)) return Object.keys(currentAssets);
  return Object.keys(currentAssets).filter(key => {
    if (!Object.hasOwn(previousAssets, key)) return true;
    const current = currentAssets[key];
    const previous = previousAssets[key];
    return current.sha256 !== previous.sha256 || current.bytes !== previous.bytes;
  });
}
