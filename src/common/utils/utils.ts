export class Utils {
    static serverResponse({
        response,
        msg,
        value,
        data,
        error,
        code,
    }: {
        response: any,
        msg: string,
        value: boolean,
        data?: any,
        error?: any,
        code: number,
    }){
        response.status(code).json({
            msg,
            value,
            data,
            error,
        });
    }
}