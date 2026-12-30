#
# @lc app=leetcode id=3842 lang=python3
#
# [3842] Toggle Light Bulbs
#

# @lc code=start
class Solution:
    def toggleLightBulbs(self, bulbs: list[int]) -> list[int]:
        res: list[int] = []

        for b in bulbs:
            if b in res:
                res.remove(b)
            else:
                res.append(b)

        return sorted(res)
# @lc code=end

