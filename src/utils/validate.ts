/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-14 17:36:31
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2024-04-24 09:27:54
 * @Description:
 * @FilePath: \ztportal-web\src\utils\validate.ts
 *
 */
/**
 * @param {string} path
 * @returns {Boolean}
 */
export function isExternal(path: string) {
  return /^(https?:|mailto:|tel:)/.test(path);
}

export const isArray = (arg: any) => {
  if (typeof Array.isArray === "undefined") {
    return Object.prototype.toString.call(arg) === "[object Array]";
  }
  return Array.isArray(arg);
};
/* 验证手机号*/
export function isvalidatePhone(str: string) {
  const reg: RegExp = /^1[0-9]\d{9}$/;
  return reg.test(str);
}
/* 验证身份证*/
export function isvalidateIdCard(str: string) {
  const reg: RegExp =
    /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/;
  return reg.test(str);
}
// *邮箱*/
export function isvalidateEmail(str: string) {
  const reg: RegExp = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  return reg.test(str);
}
/* 验证密码 长度不能小于6位且不能大于20位字符,必须包含大写字母、小写字母*/
export function isvalidatePassword(password: string) {
  let ISPWD: RegExp = /^(?![A-Za-z]+$)(?![A-Z\d]+$)(?![A-Z\W]+$)(?![a-z\d]+$)(?![a-z\W]+$)(?![\d\W]+$)\S{6,20}$/;
  console.log(ISPWD.test(password));
  return ISPWD.test(password);
}
// *只能输入数字，可为负数 */
export function validateLimit(str: string) {
  console.log(typeof str);
  let value = str.replace(/^([0-9-]\d*)?.*$/, "$1");
  return value;
}
// *正则 0-10位数字 第一位可以为0 */
export function validatNumber10(str: any, numCustom: number = 9) {
  const regex = "^0" + "\\" + "d{0," + numCustom + "}$|^[1-9]" + "\\" + "d{0," + numCustom + "}$";
  let reg = new RegExp(regex);
  return reg.test(str);
}
// https://blog.csdn.net/m0_67948827/article/details/128231726
// *正则 整数*/
export function validatInteger(str: any) {
  const regex = /^[1-9][0-9]*$/;
  return regex.test(str);
}
