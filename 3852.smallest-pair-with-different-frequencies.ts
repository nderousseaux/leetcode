/*
 * @lc app=leetcode id=3852 lang=typescript
 *
 * [3852] Smallest Pair With Different Frequencies
 */

// @lc code=start
function minDistinctFreqPair(nums: number[]): number[] {
    let res: number[] = [Infinity, Infinity];
    let freq = new Map<number, number>();
    for (const n of nums)
        freq.set(n, (freq.get(n) || 0) + 1)

    for (const x of freq.keys()) {
        for (const y of freq.keys()) {
            if (x == y) continue;
            if (x >= y) continue;
            if (freq.get(x) == freq.get(y)) continue;

            if (x < res[0]) res = [x,y];
            else if (x == res[0] && y < res[1]) res = [x,y];
            
        }
    }
    return res[0] == Infinity ? [-1,-1] : res;
};
// @lc code=end

