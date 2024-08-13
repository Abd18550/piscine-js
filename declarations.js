const escapeStr = '`, \\, /, " \''
const arr = [4, '2']
const obj = {
    str: 'abd',
    num: 7,
    bool: false,
    undef: undefined,
}
const nested = {
    obj:
    {
    arr: [4, undefined, '2'],
    num: 9,
    bool: true,
    }
}
Object.freeze(obj, nested, arr);