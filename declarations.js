const escapeStr = '`, \\, /, " \''
const arr = [4, '2'];
const obj = {
    str: 'abd',
    num: 7,
    bool: false,
    undef: undefined,
};
const nested = {
    arr: [4, undefined, '2'],
    obj:
    {
    str: 'abd',
    num: 9,
    bool: true,
    }
};
Object.freeze(nested);
Object.freeze(nested.arr);
Object.freeze(nested.obj);