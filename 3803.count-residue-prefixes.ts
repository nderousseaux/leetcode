/*
 * @lc app=leetcode id=3803 lang=typescript
 *
 * [3803] Count Residue Prefixes
 */

// @lc code=start
function residuePrefixes(s: string): number {
  function isResidue(s1: string): boolean {
    return s1.length % 3 == new Set(s1.split("")).size
  }
  let res: number = 0;
  for (let i = 0; i < s.length; i++)
    res += isResidue(s.substring(0, i + 1)) ? 1 : 0
  return res;
};
// @lc code=end
