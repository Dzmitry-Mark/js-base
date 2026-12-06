const url = 'https://purpleschool.ru/course/javascript';

function getUrlParts(url) {
    const [protocol, _, host, ...path] = url.split('/');
    console.log(`Protocol: ${protocol.split(':')[0]}`);
    console.log(`Host: ${host}`);
    console.log(`path: /${path.join('/')}`);
}

getUrlParts(url);