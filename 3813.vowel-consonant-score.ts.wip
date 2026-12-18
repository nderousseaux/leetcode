/*
 * @lc app=leetcode id=3813 lang=typescript
 *
 * [3813] Vowel-Consonant Score
 */

// @lc code=start
function vowelConsonantScore(s: string): number {
  let v: number = 0;
  let c: number = 0;
  for (let i = 0; i < s.length; i++) {
    if (s.charCodeAt(i) < 97 || s.charCodeAt(i) > 122) continue;
    if ([97, 101, 105, 111, 117].indexOf(s.charCodeAt(i)) != -1) v++;
    else c++;
  }
  return c > 0 ? Math.floor(v / c) : 0;
};
// @lc code=end
