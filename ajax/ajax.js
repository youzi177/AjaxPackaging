import DEFAULTS from './defaults.js';
import { serialize, addURLData, serializeJSON } from './utils.js';
import {
  HTTP_GET,
  CONTENT_TYPE_FORM_URLENCODED,
  CONTENT_TYPE_FORM_JSON,
} from './constants.js';
class Ajax {
  constructor(url, options) {
    this.url = url;
    this.options = Object.assign({}, DEFAULTS, options);
    //初始化
    this.init();
  }
  //初始化
  init() {
    //实例化XMLHttpRequest
    const xhr = new XMLHttpRequest();
    this.xhr = xhr;
    this.bindEvent(); //监听事件
    //get的时候，传参数需要处理addParam()
    xhr.open(this.options.method, this.url + this.addParam(), true);
    //send之前，设置一些请求配置
    this.setResponseType();
    this.setCookie();
    this.setTimeout();
    //发送请求
    this.sendData();
    // xhr.send();
  }

  //监听事件
  bindEvent() {
    const xhr = this.xhr;
    const { success, httpCodeError, error, abort, timeout } = this.options;
    //请求成功完成时触发
    xhr.onload = () => {
      if (this.ok()) {
        success(xhr.response, xhr);
      } else {
        httpCodeError(xhr.status, xhr);
      }
    };
    //请求失败时触发
    xhr.onerror = () => {
      error(xhr);
    };
    //onabort请求被取消时触发
    xhr.onabort = () => {
      abort(xhr);
    };
    //ontimeout请求超时时触发
    xhr.ontimeout = () => {
      timeout(xhr);
    };
  }
  //检测响应http状态码是否正常
  ok() {
    const xhr = this.xhr;
    return (xhr.status >= 200 && xhr.status < 300) || xhr.status === 304;
  }
  //在地址上添加数据
  addParam() {
    const { params } = this.options;
    //如果为空，直接返回''，比如post请求params就是null
    //要传对象
    if (!params) {
      return '';
    }
    //处理对象形式
    //两种情况：一种本身没参数的，一种本身就带参数的，追加参数的
    //工具类解决
    return addURLData(this.url, serialize(params));
  }
  //设置responseType
  setResponseType() {
    this.xhr.responseType = this.options.responseType;
  }
  //设置是否携带Cookie
  setCookie() {
    if (this.options.withCredentials) {
      this.xhr.withCredentials = true;
    }
  }
  //设置超时时间
  setTimeout() {
    const { timeoutTime } = this.options;
    if (timeoutTime > 0) {
      this.xhr.timeout = timeoutTime;
    }
  }
  //发送
  sendData() {
    const xhr = this.xhr;
    if (!this.isSendData()) {
      return xhr.send(null);
    }
    //需要传入就直接传入发送了，但是这里需要判断数据的格式
    //xhr.send()
    let resultData = null;
    const { data } = this.options;
    //判断是不是FormData
    if (this.isFormData()) {
      resultData = data;
    } else if (this.isFormURLEncodedData()) {
      //发送application/x-www-form-urlencoded格式数据
      this.setContentType(CONTENT_TYPE_FORM_URLENCODED);
      resultData = serialize(data);
    } else if (this.isJSONData()) {
      //发送JSON格式数据
      this.setContentType(CONTENT_TYPE_FORM_JSON);
      resultData = serializeJSON(data);
    } else {
      this.setContentType();
      resultData = data;
    }
    console.log('resultData=', resultData);
    xhr.send(resultData);
  }
  //是否需要使用send发送数据
  isSendData() {
    const { data, method } = this.options;
    if (!data) return false;
    //判断，转成都是小写
    if (method.toLowerCase() === HTTP_GET.toLowerCase()) return false;
    return true;
  }
  //判断是不是FormData
  isFormData() {
    console.log('contentType=', this.options.contentType);
    return this.options.data instanceof FormData;
  }
  //application/x-www-form-urlencoded格式数据
  isFormURLEncodedData() {
    console.log('contentType=', this.options.contentType);
    return this.options.contentType
      .toLowerCase()
      .includes(CONTENT_TYPE_FORM_URLENCODED);
  }
  //json
  isJSONData() {
    console.log('contentType=', this.options.contentType);
    return this.options.contentType
      .toLowerCase()
      .includes(CONTENT_TYPE_FORM_JSON);
  }
  //setContentType
  setContentType(contentType = this.options.contentType) {
    if (!contentType) return;
    this.xhr.setRequestHeader('Content-Type', contentType);
  }
  //获取
  getXHR() {
    return this.xhr;
  }
}
export default Ajax;
