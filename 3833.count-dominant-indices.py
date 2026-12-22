#
# @lc app=leetcode id=3833 lang=python3
#
# [3833] Count Dominant Indices
#

# @lc code=start
class Solution:
    def dominantIndices(self, nums: List[int]) -> int:

        res: int = 0
        for idx, num in enumerate(nums):
            if num > (sum(nums[idx:]) / (len(nums)-idx)):
                res+=1
        return res

# @lc code=end
