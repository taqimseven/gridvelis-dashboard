export type Role="Admin"|"Manager"|"Analyst"|"Viewer";
export type UserStatus="Active"|"Invited"|"Suspended";
export type User={id:string;name:string;email:string;role:Role;status:UserStatus;joined:string;department:string};
export type TxStatus="Completed"|"Pending"|"Refunded"|"Failed";
export type Method="Credit card"|"Bank transfer"|"Wallet";
export type Transaction={id:string;customer:string;email:string;amount:number;date:string;status:TxStatus;method:Method};
export const END="2025-11-30";
export const names=["Olivia Bennett","Liam Chen","Amelia Rodriguez","Noah Williams","Sophia Park","Ethan Patel","Isabella Martin","Lucas Johnson","Mia Thompson","Oliver Garcia","Charlotte Lee","James Wilson","Ava Robinson","Henry Kim","Grace Davis","Benjamin Clark","Ella Lewis","Alexander Walker","Chloe Hall","Daniel Young","Zoe Allen","Leo King","Aria Wright","Jack Scott"];
const roles:Role[]=["Admin","Manager","Analyst","Viewer"];
const departments=["Operations","Finance","Product","Engineering","Sales"];
export const seedUsers:User[]=names.map((name,i)=>({id:`USR-${1001+i}`,name,email:name.toLowerCase().replace(" ",".")+"@example.com",role:roles[i%4],status:i%9===7?"Invited":i%11===9?"Suspended":"Active",joined:`2025-${String(1+i%11).padStart(2,"0")}-${String(2+(i*3)%26).padStart(2,"0")}`,department:departments[i%5]}));
const methods:Method[]=["Credit card","Bank transfer","Wallet"];
const start=Date.UTC(2025,5,4);
export const seedTransactions:Transaction[]=Array.from({length:180},(_,day)=>Array.from({length:4+day%4},(_,i)=>{
 const n=day*8+i; const customer=seedUsers[(day*3+i*5)%seedUsers.length];
 const status:TxStatus=n%19===0?"Failed":n%13===0?"Refunded":n%9===0?"Pending":"Completed";
 const trend=day*2.4;
 return {id:`TXN-${10000+n}`,customer:customer.name,email:customer.email,amount:Math.round(80+((n*43+day*113)%730)+trend),date:new Date(start+day*86400000).toISOString().slice(0,10),status,method:methods[(n+day)%3]}
})).flat().sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));
export function getPeriod(transactions:Transaction[],days:number,offset=0){const end=Date.parse(END)-offset*86400000;const from=end-(days-1)*86400000;return transactions.filter(t=>Date.parse(t.date)>=from&&Date.parse(t.date)<=end)}
export function summarize(transactions:Transaction[]){const complete=transactions.filter(t=>t.status==="Completed");return {revenue:complete.reduce((a,t)=>a+t.amount,0),count:transactions.length,completed:complete.length,rate:transactions.length?complete.length/transactions.length*100:0,average:complete.length?complete.reduce((a,t)=>a+t.amount,0)/complete.length:0}}
export function series(transactions:Transaction[],days:number){const now=getPeriod(transactions,days),previous=getPeriod(transactions,days,days);const chunk=days===7?1:days===30?5:15;
return Array.from({length:Math.ceil(days/chunk)},(_,i)=>{const d=Date.parse(END)-(days-1-i*chunk)*86400000;const stop=Math.min(Date.parse(END),d+(chunk-1)*86400000);const get=(data:Transaction[],delta:number)=>data.filter(t=>Date.parse(t.date)>=d-delta&&Date.parse(t.date)<=stop-delta&&t.status==="Completed").reduce((a,t)=>a+t.amount,0);return {label:new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"}),revenue:get(now,0),previous:get(previous,days*86400000)}})}
export function filterUsers(users:User[],query:string,role:string,status:string){const q=query.trim().toLowerCase();return users.filter(u=>(!q||[u.name,u.email,u.department,u.id].some(x=>x.toLowerCase().includes(q)))&&(role==="All roles"||u.role===role)&&(status==="All statuses"||u.status===status))}
export function filterTransactions(tx:Transaction[],query:string,status:string,method:string){const q=query.trim().toLowerCase();return tx.filter(t=>(!q||[t.id,t.customer,t.email].some(x=>x.toLowerCase().includes(q)))&&(status==="All statuses"||t.status===status)&&(method==="All methods"||t.method===method))}
