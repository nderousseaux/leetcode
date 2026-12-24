#
# @lc app=leetcode id=3736 lang=python3
#
# [3736] Minimum Moves to Equal Array Elements III
#

# @lc code=start
class Solution:
    def minMoves(self, nums: List[int]) -> int:
        m: int = max(nums)
        return sum([m - i for i in nums])
# @lc code=end
