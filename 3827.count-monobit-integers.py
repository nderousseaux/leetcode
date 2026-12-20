#
# @lc app=leetcode id=3827 lang=python3
#
# [3827] Count Monobit Integers
#

# @lc code=start
class Solution:
    def countMonobit(self, n: int) -> int:
        return int(log2(n+1)+1)
# @lc code=end
