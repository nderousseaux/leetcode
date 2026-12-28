/*
 * @lc app=leetcode id=3707 lang=typescript
 *
 * [3707] Equal Score Substrings
 */

// @lc code=start
function scoreBalance(s: string): boolean {
  function score(s1: string): number {
    let res: number = 0;
    for (let i = 0; i < s1.length; i++)
      res += s1.charCodeAt(i) - 96;
    return res;
  }

  for (let i = 1; i < s.length; i++) {
    if (score(s.substring(0, i)) == score(s.substring(i, s.length)))
      return true;
  }

  return false;
};
// @lc code=end
