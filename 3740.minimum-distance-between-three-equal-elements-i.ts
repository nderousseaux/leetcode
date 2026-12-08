/*
 * @lc app=leetcode id=3740 lang=typescript
 *
 * [3740] Minimum Distance Between Three Equal Elements I
 */

// @lc code=start
function minimumDistance(nums: number[]): number {
  let res: number = Infinity;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      for (let k = j + 1; k < nums.length; k++) {
        if (nums[i] == nums[j] && nums[j] == nums[k])
          res = Math.min(res, Math.abs(i - j) + Math.abs(j - k) + Math.abs(k - i))
      }
    }
  }
  return res == Infinity ? -1 : res;
};
// @lc code=end
