#
# @lc app=leetcode id=3697 lang=python3
#
# [3697] Compute Decimal Representation
#

# @lc code=start
class Solution:
    def decimalRepresentation(self, n: int) -> List[int]:
        res: List[int] = []
        for idx, value in enumerate(str(n)):
            if value != '0':
                res.append(10**(len(str(n))-idx-1) * int(value))
        return res
# @lc code=end
