const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1100}});
 try {
 for(const [name,url] of [['10-repository','https://github.com/HenryPaul11/NorthwindLab'],['11-commits','https://github.com/HenryPaul11/NorthwindLab/commits/main/']]){
  const response=await page.goto(url,{waitUntil:'domcontentloaded'});
  if(response.status()!==200)throw new Error('Public access failed '+response.status());
  await page.screenshot({path:'docs/evidence/'+name+'.png',fullPage:true});
 }
 console.log('Repositorio e historial accesibles sin sesión');
 } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});

