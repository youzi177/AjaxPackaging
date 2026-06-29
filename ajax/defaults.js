import { HTTP_GET, CONTENT_TYPE_FORM_URLENCODED } from './constants.js';
//默认参数
const DEFAULTS = {
  method: HTTP_GET,
  params: null, //请求头
  data: null, //请求体
  contentType: CONTENT_TYPE_FORM_URLENCODED,
  response: '',
  timeoutTime: 0,
  withCredentials: false,
  //方法
  success() {},
  httpCodeError() {},
  error() {},
  abort() {},
  timeout() {},
};
export default DEFAULTS;
