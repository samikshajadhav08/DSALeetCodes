/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function(pairs) {
    const into = new Map();  // into.get(b): the starts of the pairs that end with b
    const exits = new Map();
    for (const [a, b] of pairs) {
        if (!into.has(b))
            into.set(b, []);
        into.get(b).push(a);
        exits.set(a, (exits.get(a) ?? 0) + 1);
    }

    let last = pairs[0][1];  // anything on a cycle
    for (const [b, starts] of into)
        if (starts.length > (exits.get(b) ?? 0)) {  // more entries than exits
            last = b;
            break;
        }

    const ans = [], stack = [last];
    while (stack.length) {
        const starts = into.get(stack.at(-1));
        if (starts?.length) {
            stack.push(starts.pop());
        } else {
            const a = stack.pop();
            if (stack.length)
                ans.push([a, stack.at(-1)]);
        }
    }

    return ans;
};