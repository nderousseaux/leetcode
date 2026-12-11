#
# @lc app=leetcode id=3754 lang=python3
#
# [3754] Concatenate Non-Zero Digits and Multiply by Sum I
#

# @lc code=start
class Solution:
    def sumAndMultiply(self, n: int) -> int:
        x: int = int("0" + "".join([d for d in str(n) if d != "0"]))
        return x * sum([int(d) for d in str(x)])
# @lc code=end
