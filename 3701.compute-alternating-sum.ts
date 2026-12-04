/*
 * @lc app=leetcode id=3701 lang=typescript
 *
 * [3701] Compute Alternating Sum
 */

// @lc code=start
function alternatingSum(nums: number[]): number {
  return nums.reduce((a, c, idx) => {
    return idx % 2 == 0 ? a + c : a - c;
  });
};
// @lc code=end
