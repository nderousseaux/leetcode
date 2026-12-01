/*
 * @lc app=leetcode id=3692 lang=typescript
 *
 * [3692] Majority Frequency Characters
 */

// @lc code=start
function majorityFrequencyGroup(s: string): string {
  let freq = new Map<string, number>();
  for (let l of s)
    freq.set(l, (freq.get(l) ?? 0) + 1);

  // Get this : 4: [d], 3: [a,b], 2: [c] etc...
  let group = new Map<number, string>();
  for (let e of [...freq.entries()])
    group.set(e[1], (group.get(e[1]) ?? '') + e[0]);

  // Get majority group
  let groupMax: [number, string] = [0, ''];
  for (let e of [...group.entries()]) {
    if (
      groupMax[1].length < e[1].length ||
      (groupMax[1].length == e[1].length && groupMax[0] < e[0])
    )
      groupMax = e;
  }
  return groupMax[1];
};
// @lc code=end
