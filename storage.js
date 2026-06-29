const storage = window.localStorage;
//设置
const set = (k, v) => {
  storage.setItem(k, JSON.stringify(v));
};
//获取
const get = (k, v) => {
  return JSON.parse(storage.getItem(k));
};
const remove = (k) => {
  storage.removeItem(k);
};
const clear = () => {
  storage.clear();
};
export { set, get, remove, clear };
