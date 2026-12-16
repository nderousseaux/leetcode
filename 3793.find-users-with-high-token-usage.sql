--
-- @lc app=leetcode id=3793 lang=postgresql
--
-- [3793] Find Users with High Token Usage
--

-- @lc code=start
-- Write your PostgreSQL query statement below
SELECT
    user_id,
    COUNT(prompt) AS prompt_count,
    ROUND(AVG(tokens),2) AS avg_tokens
FROM
    prompts
GROUP BY
    user_id
HAVING
    COUNT(prompt) > 2 AND
    MAX(tokens) > AVG(tokens)
ORDER BY
    avg_tokens DESC,
    user_id ASC
;
-- @lc code=end
