import {HiveLexer} from '../../grammar/hive';

const INVALID_TOKEN_STRING = '!"#$%&\'()*+,-./:;<=>?@[\\]^`{|}~';

export const isInvalidTokenString = (tokenString: string) => {
    return INVALID_TOKEN_STRING.includes(tokenString);
};

export const isKeyWord = (tokenString: string) => {
    HiveLexer.symbolicNames;
};


export function genRealColumn(text: string) {
    if (text.includes('.') && !text.includes('*')) {
        return text.split('.').slice(-1)?.[0];
    } else {
        return text;
    }
}