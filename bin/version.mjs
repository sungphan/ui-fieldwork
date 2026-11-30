export const validVersion = /^(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)(?:-(?:0|[1-9][0-9]*|[0-9]*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9][0-9]*|[0-9]*[A-Za-z-][0-9A-Za-z-]*))*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;

export function compareVersions(left, right) {
  function parts(version) {
    const [, core, preview] = /^(\d+\.\d+\.\d+)(?:-([^+]+))?/.exec(version);
    return [core.split('.').map(BigInt), preview?.split('.')];
  }
  const [a, preA] = parts(left);
  const [b, preB] = parts(right);
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
  }
  if (!preA || !preB) return Number(!preA) - Number(!preB);
  for (let i = 0; i < Math.min(preA.length, preB.length); i++) {
    const x = preA[i], y = preB[i];
    if (x === y) continue;
    const numericX = /^\d+$/.test(x), numericY = /^\d+$/.test(y);
    if (numericX && numericY) {
      if (BigInt(x) !== BigInt(y)) return BigInt(x) < BigInt(y) ? -1 : 1;
    } else if (numericX !== numericY) return numericX ? -1 : 1;
    else return x < y ? -1 : 1;
  }
  return preA.length - preB.length;
}
