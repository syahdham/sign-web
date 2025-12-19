import _ from "lodash";

export const storageWithExpire = {
  defaultTtl: (60 * 1000) * 60, // 1 hour
  get: (key) => {
    const itemStr = localStorage.getItem(key)

    if (!itemStr) return null

    const item = JSON.parse(itemStr)
    const now  = new Date()

    if (now.getTime() > item.expire) {
      localStorage.removeItem(key)
      return null
    }

    return item.value
  },
  set: (key, value, ttl) => {
    const now = new Date()

    const item = {
      value: value,
      expire: now.getTime() + (ttl || storageWithExpire.defaultTtl)
    }

    localStorage.setItem(key, JSON.stringify(item))
  }
}

export const base64ToFile = (base64, filename) => {
  let arr = base64.split(','),
    mime = arr[0].match(/:(.*?);/)[1],
    bStr = atob(arr[1]),
    n = bStr.length,
    u8arr = new Uint8Array(n)

  while(n--) {
    u8arr[n] = bStr.charCodeAt(n)
  }

  return new File([u8arr], filename, {type:mime})
}

export const toBase64 = file => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = () => resolve(reader.result);
  reader.onerror = error => reject(error);
});
