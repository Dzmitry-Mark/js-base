const query = {
    search: 'Вася',
    take: 10,
};

function objectToQueryString(params) {
    const parts = [];
    for (const key in params) {
        parts.push(`${key}=${params[key]}`);
    }

    return parts.join('&');
}

console.log(objectToQueryString(query));
