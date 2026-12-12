/*
 * @lc app=leetcode id=3774 lang=typescript
 *
 * [3774] Absolute Difference Between Maximum and Minimum K Elements
 */

// @lc code=start
function absDifference(nums: number[], k: number): number {
  nums.sort((a, b) => a - b);
  return Math.abs(
    nums.slice(0, k).reduce((a, c) => a + c) -
    nums.slice(nums.length - k).reduce((a, c) => a + c)
  );
};
// @lc code=end
