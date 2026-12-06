/*
 * @lc app=leetcode id=3726 lang=typescript
 *
 * [3726] Remove Zeros in Decimal Representation
 */

// @lc code=start
function removeZeros(n: number): number {
  return parseInt(n.toString().split("").filter(v => v != "0").join(""))
};
// @lc code=end
