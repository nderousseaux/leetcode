#
# @lc app=leetcode id=3731 lang=python3
#
# [3731] Find Missing Elements
#

# @lc code=start
class Solution:
    def findMissingElements(self, nums: List[int]) -> List[int]:
        return [i for i in range(min(nums), max(nums)) if i not in nums]
# @lc code=end
