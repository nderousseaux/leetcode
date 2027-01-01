#
# @lc app=leetcode id=3769 lang=python3
#
# [3769] Sort Integers by Binary Reflection
#

# @lc code=start
class Solution:
    def sortByReflection(self, nums: List[int]) -> List[int]:
        def binReflec(n: int) -> int:
            return int(bin(n)[2:][::-1], base=2)
        return sorted(nums, key=lambda n: (binReflec(n), n))
# @lc code=end
