#
# @lc app=leetcode id=3712 lang=python3
#
# [3712] Sum of Elements With Frequency Divisible by K
#

# @lc code=start
class Solution:
    def sumDivisibleByK(self, nums: List[int], k: int) -> int:
        freq = {}
        for n in nums:
            freq[n] = freq.get(n, 0) + 1

        res = 0
        for n, f in freq.items():
            res += n * f if f % k == 0 else 0

        return res
# @lc code=end
