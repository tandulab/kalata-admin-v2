
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="1b7d4c2c-74eb-5b05-bab6-a089aa0d5adb")}catch(e){}}();
import{K as t,N as s,J as n}from"./index96317.js";class r{static async uploadFile(e){return(await t("uploads",e)).data}static async uploadResponse(e){const a={headers:{"Content-Type":e.file.type}};return delete s.defaults.headers.common.uid,delete s.defaults.headers.common.Uid,delete s.defaults.headers.common["token-type"],delete s.defaults.headers.common["access-token"],delete s.defaults.headers.common.client,await s.put(e.upload_url,e.file,a)}static async uploadDone(e){return(await t(`/uploads/${e}/done`,{})).data}static async deleteFile(e){const a=new Map;return(await n(`/uploads/${e}`,a)).data}}export{r as U};

//# debugId=1b7d4c2c-74eb-5b05-bab6-a089aa0d5adb
