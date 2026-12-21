function iterativeFibonacci(num) {
    let result = []

    for (let i = 0; i < num; i++) {
        if (i === 0) {
            result.push(i);
        } else if (i === 1) {
            result.push(i);
        } else {
            result.push(result[i-2] + result[i-1]);
        }
    }
    return result
}

export {iterativeFibonacci}