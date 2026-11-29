/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function(n, restrictions, requests) {
    const parent = Array.from({length: n}, (_, i) => i);
    const find = i => {
        while (parent[i] !== i) i = parent[i] = parent[parent[i]];
        return i;
    };

    const friends = Array.from({length: n}, (_, i) => 1n << BigInt(i));  // friends[b]: the group of leader b, bit i is person i
    const banned = Array(n).fill(0n);  // banned[b]: everyone that group cannot take in
    for (const [x, y] of restrictions) {
        banned[x] |= 1n << BigInt(y);
        banned[y] |= 1n << BigInt(x);
    }

    const result = [];
    for (let [u, v] of requests) {
        [u, v] = [find(u), find(v)];
        const ok = (friends[u] & banned[v]) === 0n;  // nobody in one group is banned for the other
        if (ok) {
            parent[v] = u;  // the two groups join
            friends[u] |= friends[v];
            banned[u] |= banned[v];
        }
        result.push(ok);
    }
    return result;
};
