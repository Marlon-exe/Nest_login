"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Utils = void 0;
class Utils {
    static serverResponse({ response, msg, value, data, error, code, }) {
        response.status(code).json({
            msg,
            value,
            data,
            error,
        });
    }
}
exports.Utils = Utils;
//# sourceMappingURL=utils.js.map