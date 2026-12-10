/*
 * @lc app=leetcode id=3750 lang=typescript
 *
 * [3750] Minimum Number of Flips to Reverse Binary String
 */

// @lc code=start
function minimumFlips(n: number): number {
  let a: string = n.toString(2);
  let countDiff: number = 0;
  for (let i = 0; i < a.length / 2; i++) {
    if (a[i] != a[a.length - i - 1]) countDiff++;
  }
  return countDiff * 2;
};
// @lc code=end
