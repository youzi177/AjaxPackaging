//工具函数

//数据序列化成urlencoded格式的字符串
const serialize = (param) => {
  const results = [];
  for (const [key, value] of Object.entries(param)) {
    results.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
  }
  return results.join('&');
};

//给url添加参数
const addURLData = (url, data) => {
  if (!data) return '';
  //判断url是否已经有参数
  //如果有?就用&，如果没有就用?
  const mark = url.includes('?') ? '&' : '?';
  return `${mark}${data}`;
};
//数据序列化成json
const serializeJSON = (param) => {
  return JSON.stringify(param);
};
export { serialize, addURLData, serializeJSON };
