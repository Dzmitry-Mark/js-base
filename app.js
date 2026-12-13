const dates = ['10-02-2022', 'тест', '11/12/2023', '00/13/2022', '41/12/2023'];

function validateDate(date) {
    return (date.day > 0 && date.day <= 31) && (date.month > 0 && date.month <= 12) && (date.year > 1000);
}

function parseFormatDate(date) {
    if (date.includes('-')) {
        const [day, month, year] = date.split('-');
        return {day, month, year};
    } else if (date.includes('/')) {
        const [month, day, year] = date.split('/');
        return {day, month, year};
    }
    return {};
}

function parseDate(dates) {
    return dates.reduce((acc, date) => {
        const parsedDate = parseFormatDate(date);
        if (validateDate(parsedDate)) {
            acc.push(`${parsedDate.day}-${parsedDate.month}-${parsedDate.year}`);
        }
        return acc;
    }, []);
    //return dates.filter(date => validateDate(parseFormatDate(date)));
}

console.log(parseDate(dates));
