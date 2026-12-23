/*
 * @lc app=leetcode id=3838 lang=typescript
 *
 * [3838] Weighted Word Mapping
 */

// @lc code=start
function mapWordWeights(words: string[], weights: number[]): string {
  function getWeight(w: string) {
    let r: number = 0;
    for (let l of w)
      r += weights[l.charCodeAt(0) - 97];
    return r % 26;
  }

  let res: string = "";
  for (let s of words)
    res += String.fromCharCode(Math.abs(getWeight(s) - 25) + 97);
  return res;
};
// @lc code=end
