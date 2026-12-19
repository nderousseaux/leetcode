#
# @lc app=leetcode id=3823 lang=python3
#
# [3823] Reverse Letters Then Special Characters in a String
#

# @lc code=start
class Solution:
    def reverseByType(self, s: str) -> str:
        letters: List[str] = []
        special: List[str] = []
        s = list(s)

        for idx, let in enumerate(s):
            (letters if ord(let) >= 97 and ord(let) <= 122 else special).append(let)

        for idx, let in enumerate(s):
            s[idx] = (letters if ord(let) >= 97 and ord(let) <= 122 else special).pop()

        return "".join(s)
# @lc code=end
