/*
 * @lc app=leetcode id=3745 lang=typescript
 *
 * [3745] Maximize Expression of Three Elements
 */

// @lc code=start
function maximizeExpressionOfThree(nums: number[]): number {
  let res: number = -Infinity;
  for (let a = 0; a < nums.length; a++) {
    for (let b = 0; b < nums.length; b++) {
      if (a == b) continue;
      for (let c = 0; c < nums.length; c++) {
        if (a == c || b == c) continue;
        res = Math.max(res, nums[a] + nums[b] - nums[c]);
      }
    }
  }
  return res;
};
// @lc code=end
