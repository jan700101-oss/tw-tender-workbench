// 暫時性測試：比較不同抓法對採購網的回應（只讀，不寫任何檔案）
const SEARCH="https://web.pcc.gov.tw/prkms/tender/common/basic/readTenderBasic";
const iso=d=>new Date(Date.now()+28800000+d*86400000).toISOString().slice(0,10);
const roc=s=>{const[y,m,d]=s.split("-");return`${Number(y)-1911}/${m}/${d}`;};
const params=new URLSearchParams({firstSearch:"true",searchType:"basic",tenderType:"TENDER_DECLARATION",tenderWay:"TENDER_WAY_ALL_DECLARATION",dateType:"isSpdt",tenderStartDate:roc(iso(-60)),tenderEndDate:roc(iso(0)),pageSize:"100"});
const UA={old:"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/121.0.0.0 Safari/537.36",fix:"tw-tender-workbench/2.0"};
async function one(page,ua){const p=new URLSearchParams(params);p.set("d-49738-p",String(page));
 try{const r=await fetch(`${SEARCH}?${p}`,{headers:{"User-Agent":UA[ua],"Accept-Language":ua==="old"?"zh-TW,zh;q=0.9":"zh-TW"},signal:AbortSignal.timeout(60000)});const t=await r.text();return `${r.status}/${t.length}`;}catch(e){return `ERR ${e.message}`;}}
const pages=[2,9,21,40];
for(const ua of ["fix","old"]){const out=[];for(const pg of pages){out.push(`p${pg}=${await one(pg,ua)}`);await new Promise(r=>setTimeout(r,300));}console.log(`serial ${ua}: ${out.join(" ")}`);}
for(const ua of ["fix","old"]){const out=await Promise.all(pages.map(pg=>one(pg,ua)));console.log(`parallel4 ${ua}: ${out.join(" ")}`);}
