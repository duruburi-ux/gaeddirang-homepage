import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import content from '../assets/public-content.js';
const root=new URL('../',import.meta.url);
const read=f=>readFile(new URL(f,root),'utf8');
const ctx=vm.createContext({GaeddirangContent:content,lang:0,l:(...v)=>v[ctx.lang],txt:v=>v[ctx.lang],languages:['ko','ja','en'],
 icon:x=>x,icontext:(x,label)=>label,buttons:(act,label)=>'<button data-act="'+act+'">'+label+'</button>',external:(url,text,cls)=>'<a href="'+url+'" class="'+cls+'">'+text+'</a>',
 buyLink:()=>'',TextEncoder});
for(const name of ['catalog','works'])vm.runInContext(await read('assets/front/'+name+'.js'),ctx);
const {catalog,workGallery}=vm.runInContext('({catalog,workGallery})',ctx);
const detail=(key,id)=>{assert.equal(workGallery.select(key,id),id);return workGallery.render(id)};
const index=key=>{workGallery.select(key,'');return workGallery.render('')};
test('All four primary entry areas and the preserved collaboration archive work in Korean, Japanese and English',()=>{
 for(let lang=0;lang<3;lang++){
  ctx.lang=lang;
  for(const key of ['design','schools','programs','more','collabs']){
   const html=index(key);
   assert.equal((html.match(/data-works="/g)||[]).length,5);
   assert.match(html,new RegExp('data-works="'+key+'" aria-current="page"'));
   assert.match(html,new RegExp('data-collection="'+key+'"'));
  }
 }
});
test('Known legacy school and published-book routes are preserved and nine annual books are represented',()=>{
 ctx.lang=0;
 const design=index('design');
 for(const id of ['poems','hojeo','heungeop','forest','daerim6','daerim5','moongori','village-stories-2026'])assert.match(design,new RegExp('data-work="'+id+'"'));
 assert.match(detail('schools','poems'),/내 마음의 날씨/);
 assert.match(detail("schools","poems"),/weather-print\.png/);
 assert.match(detail('schools','poems'),/아직 자라는 중입니다/);
 for(const [key,id] of [['schools','hojeo'],['schools','heungeop'],['joint','forest'],['joint','daerim6'],['joint','daerim5']])assert.match(detail(key,id),new RegExp('data-project="'+id+'"'));
 const village=detail('design','village-stories-2026');
 assert.match(village,/2026 마을이야기/);
 assert.match(village,/영등포문화재단 · 영등포구립도서관/);
 assert.match(village,/편집·디자인/);
 assert.doesNotMatch(village,/출간 완료|발행일|ISBN|<img/);
});
test('Publication metadata is retained; Daerim 6 launch is not incorrectly represented as retail publication',()=>{
 for(const lang of [0,1,2]){
  ctx.lang=lang;
  const html=detail('joint','daerim6');
  assert.match(html,/979-11-996430-5-5/);
  assert.match(html,/9791199643055/);
  assert.doesNotMatch(html,/daerim5-cover|발행 예정|発行予定|Scheduled for/);
  assert.match(html,/출간기념회|出版記念会|Launch gathering/);
 }
});
test('Both catalog and portfolio descriptions correctly state six pieces of music without pairing stories',()=>{
 const book=catalog.books.find(x=>x.slug==='moongori');
 for(const lang of [0,1,2]){
  ctx.lang=lang;
  const html=detail('design','moongori');
  for(const v of [html,book.desc[lang]])assert.doesNotMatch(v,/한 곡씩|一曲ずつ|Each comes|Each of Shin/);
  assert.match(html,/여섯 곡|六曲|six original pieces/);
  assert.match(book.desc[lang],/여섯 곡|六曲|six original pieces/);
 }
});
test('Institution and creator filters share the same verified talks; no unverified Harmony row or private source link',()=>{
 ctx.lang=0;
 for(const id of ['dunchon-emotions-202605','mokdong-emotion-opening-202604','hwaseong-citizen-ai-2026']){
  assert.match(index('schools'),new RegExp('data-work="'+id+'"'));
  assert.match(index('more'),new RegExp('data-work="'+id+'"'));
  const html=detail('schools',id);
  assert.match(html,/이다솜/);
  assert.doesNotMatch(html,/지급완료|정산|notion\.com|drive\.google|수강료|신청자수/);
 }
 assert.doesNotMatch(index('schools'),/하모니학교/);
 assert.match(detail('joint','forest'),/총 20회/);
 assert.match(detail('joint','forest'),/개인 책 6종/);
 assert.match(detail('joint','forest'),/경기문화재단/);
 assert.match(detail('schools','hojeo'),/강원특별자치도교육청/);
 assert.match(detail('programs','walk-and-write-3-review'),/작은 책/);
 assert.match(index('programs'),/#board\/ko/);
});
test('Home offers direct links to the four areas, and backing site resources are cache versioned',async()=>{
 const src=await read('assets/front/press.js');
 assert.match(src,/workGallery\.activityGuide\(true\)/);
 const work=await read('assets/front/works.js');
 for(const key of ['design','schools','programs'])assert.ok(work.includes("['"+key+"'"));
 assert.ok(work.includes('/more'));
 assert.match(src,/workGallery\.worksLabel\(\)/);
 const page=await read('bookshop/index.html');
 assert.match(page,/gallery\.css\?v=exhibit63/);
 assert.match(page,/works\.js\?v=exhibit63/);
});

test('Showroom features verified outcomes and excludes Maeumbbang in all public views',()=>{
 for(let lang=0;lang<3;lang++){ctx.lang=lang; for(const key of ['all','design','schools','programs','more','collabs']){const html=index(key);assert.doesNotMatch(html,/마음빵|maeumbbang/);if(key==='all'){for(const id of ['moongori','forest','hojeo','daerim5'])assert.match(html,new RegExp('data-showcase="'+id+'"'));assert.match(html,/showroomRole/);assert.match(html,/showroomInvite/);assert.match(html,/showroomDirectory/);assert.doesNotMatch(html,/class="bookSet"/);}else{assert.doesNotMatch(html,/data-showcase=/);}}assert.equal(workGallery.select('collabs','maeumbbang'),'');assert.doesNotMatch(index('collabs'),/마음빵/);}
});

test('Exact edition covers are used for the forest pair and Daerim, with original record photographs in details',async()=>{
  for(let lang=0;lang<3;lang++){
    ctx.lang=lang;
    const home=index('all');
    for(const name of ['forest-spring-cover','forest-autumn-cover','daerim5-front'])assert.match(home,new RegExp('/assets/works/'+name+'\\.webp'));
    assert.match(home,/showroomPhoto coverPair/);
    assert.doesNotMatch(home,/forest-spring\.webp|daerim5-cover\.webp/);
    const forest=detail('joint','forest');
    assert.match(forest,/coverShelf/);
    assert.match(forest,/recordShelf/);
    for(const name of ['forest-spring-cover','forest-autumn-cover','forest-spring','forest-fall','forest-anthologies'])assert.match(forest,new RegExp('data-case-image="'+name+'"'));
    const daerim=detail('joint','daerim5');
    assert.match(daerim,/data-case-image="daerim5-front"/);
    assert.match(daerim,/data-case-image="daerim5-cover"/);
    for(const name of ['forest-spring-cover','forest-autumn-cover','daerim5-front']){
      const bytes=await readFile(new URL('assets/works/'+name+'.webp',root));
      assert.equal(bytes.toString('ascii',0,4),'RIFF');
      assert.equal(bytes.toString('ascii',8,12),'WEBP');
    }
  }
});

test('The detective comic opens the confirmed official episode, not the unrelated bookshop diary',()=>{
  for(const lang of [0,1,2]){
    ctx.lang=lang;
    const html=detail('collabs','bread-detective');
    assert.match(html,/https:\/\/www\.instagram\.com\/p\/DewQ6cUoIFH\/\?img_index=1/);
    assert.doesNotMatch(html,/224452940960/);
  }
});


test('Books and activities introduce three actual activity areas before the covers, with no public scratchpad entry',()=>{
 for(const lang of [0,1,2]){
  ctx.lang=lang;
  const all=index('all');
  assert.match(all,/class="activityGuide"/);
  assert.equal((all.match(/data-activity="/g)||[]).length,3);
  assert.ok(all.indexOf('activityGuide')<all.indexOf('class="showroom"'));
  assert.doesNotMatch(all,/#desk\/|작업 쇼룸|制作ショールーム|Work showroom/);
  assert.match(all,new RegExp('#board/'+['ko','ja','en'][lang]));
  const intro=workGallery.activityGuide(true);
  assert.match(intro,/class="portfolioLinks"/);
  assert.equal((intro.match(/data-activity="/g)||[]).length,3);
 }
});

test('Standing books on the home shelf and in the commissioned collections, with both seasonal editions',()=>{
 const shelf=workGallery.binding('/assets/moongori/cover.png','문고리')
 assert.match(shelf,/class="edge34"/)
 assert.match(shelf,/class="face34"/)
 for(let lang=0;lang<3;lang++){
   ctx.lang=lang
   const main=index('all')
   assert.equal((main.match(/class="book34(?: real34)?"/g)||[]).length,9)
   assert.match(main,/weather-print\.png.*growing-print\.png/s)
   assert.match(detail("schools","poems"),/weather-print\.png.*growing-print\.png/s)
   assert.match(main,/data-season="1"/)
   assert.match(main,/class="book34 real34"/)
   for(const tab of ['design','schools']){
     const page=index(tab)
     assert.match(page,/daerim6-cover\.png/)
     assert.match(page,/heungeop\.webp/)
     assert.match(page,/forest-autumn-cover\.webp/)
   }
 }
})

test('Paperback projections preserve trim and distinguish spine widths without wrapping documentary photos',()=>{
 const metrics=key=>{
   const markup=workGallery.binding(key)
   return ['shape','spine'].map(k=>Number(markup.match(new RegExp('--'+k+':([0-9.]+)'))[1]))
 }
 const [square,thin]=metrics('/assets/books/dasom_caught_my_emotion.jpg')
 const [portrait,thick]=metrics('/assets/moongori/cover.png')
 assert.ok(square>.90 && square<.92 && portrait>.61 && portrait<.62)
 assert.ok(thin<1 && thick>4 && thick<6)
 assert.ok(metrics('duru-revised')[1]<metrics('/assets/books/duru_someday_want_live_well.jpg')[1])
 assert.deepEqual(metrics('forest-spring-cover'),metrics('forest-autumn-cover'))
 const projectedEdge=key=>{const [,spine]=metrics(key);return spine/(100-spine)}
 const ratio=projectedEdge("daerim5-front")*128/(projectedEdge("/assets/moongori/cover.png")*117)
 assert.ok(ratio>1.85 && ratio<2)
 assert.ok(metrics("forest-spring-cover")[1]>2.5)
 assert.doesNotMatch(workGallery.binding('/assets/books/duru_you_should_write_too.jpg'),/book34/)
})

test('Only matched editions use the supplied spine artwork',()=>{
 for(const [cover,file] of [['/assets/moongori/cover.png','/assets/moongori/spine.png'],['heungeop','/assets/works/heungeop-spine.png'],['/assets/books/gaeddirang_korea_bread_odyssey.jpg','/assets/works/bread-odyssey-spine.png']]){
   const html=workGallery.binding(cover)
   assert.ok(html.includes('data-spine="art"><img src="'+file+'"'))
   assert.equal(html.split(file).length,2)
 }
 for(const other of ['hojeo','forest-spring-cover','forest-autumn-cover','daerim5-front','duru-revised'])
   assert.doesNotMatch(workGallery.binding(other),/data-spine=/)
})

test('Home and selected works show front covers without the fair spine',async()=>{
 const src=await read('assets/front/press.js')
 assert.doesNotMatch(src,/workGallery\.binding\(/)
 assert.match(src,/workGallery\.frontCover\(/)
 const home=workGallery.frontCover('/assets/moongori/cover.png','문고리')
 assert.match(home,/data-flat/)
 assert.doesNotMatch(home,/edge34|spine.png/)
 for(let lang=0;lang<3;lang++){
   ctx.lang=lang
   const main=index('all')
   assert.equal((main.match(/data-flat/g)||[]).length,9)
   assert.doesNotMatch(main,/edge34/)
   const design=index("design")
   assert.doesNotMatch(design,/edge34|face34|data-spine|spine\.png/)
   assert.match(design,/data-flat[^>]*><img src="\/assets\/moongori\/cover.png"/)
 }
})

test('The selected works pager follows the 21 displayed projects in each language',()=>{
 for(let lang=0;lang<3;lang++){
   ctx.lang=lang
   const list=[...index('all').matchAll(/href="(#gallery\/[^"]+)" data-showcase="([^"]+)"/g)]
   assert.deepEqual(list.map(x=>x[2]),['daerim6','daerim5','forest','hojeo','heungeop','moongori','poems','village-stories-2026','mundeuk', 'writers-study', 'bread-detective', 'pencils', 'memez', 'gaeddirang_korea_bread_odyssey', 'gaeddirang_quit_company_bakery_parttimer', 'dasom_snapshot_emotion', 'duru_night_snow_erased_edges', 'duru_family_cant_tell', 'duru_you_should_write_too', 'wind-56', 'wind-64'])
   assert.match(index('all'),/daerim6-cover\.png/)
   list.forEach(([,href,id],n)=>{
     const tab=href.split('/')[2]
     assert.equal(workGallery.select(tab,id),id)
     const html=workGallery.render(id,true)
     for(const neighbor of [(n+list.length-1)%list.length,(n+1)%list.length]){
       const [,path,key]=list[neighbor]
       assert.ok(html.includes('href="'+path+'" data-step="'+key+'"'))
     }
     assert.equal(html.split('class="toProjects"').length-1,2)
     assert.match(workGallery.render(id),/workBreadcrumb/)
   })
 }
})
test('Showroom filters cover every entry exactly once and constrain both pager directions',()=>{
 for(ctx.lang=0;ctx.lang<3;ctx.lang++){
  const ids=filter=>[...workGallery.showroom(filter).matchAll(/data-showcase="([^"]+)"/g)].map(m=>m[1])
  const seen=[]
  for(const [filter,n] of Object.entries({library:5,school:4,partners:4,authors:8})){
   const list=ids(filter)
   assert.equal(list.length,n)
   seen.push(...list)
   for(const [i,id] of list.entries()){
    const href=workGallery.showroom(filter).split('data-showcase="'+id+'"')[0].split('href="').pop()
    assert.equal(workGallery.select(href.split('/')[2],id),id)
    const html=workGallery.render(id,true,filter)
    for(const offset of [-1,1])assert.ok(html.includes('data-step="'+list[(i+offset+n)%n]+'"'))
   }
  }
  assert.deepEqual(seen.sort(),ids('all').sort())
 }
})

test('Daerim 6 and 5 have direct links on the homepage and in the searchable project entry',async()=>{
 const press=await read('assets/front/press.js')
 const store=await read('store.html')
 const card=store.split('<article class="project-card daerimProject"')[1].split('</article>')[0]
 for(const lang of ['ko','ja','en']){
   const html=vm.runInNewContext(press+';daerimShelf("/bookshop/#gallery/'+lang+'")',{icontext:(i,t)=>t,l:(...t)=>t[['ko','ja','en'].indexOf(lang)]})
   for(const [n,title,art] of [[6,'나의 계절도감','daerim6-cover.png'],[5,'감정을 쓰다, 나를 만나다','daerim5-front.webp']]){
     for(const [section,locale] of [[html,lang],[card,'ko']]){
       const link=section.split('href="/bookshop/#gallery/'+locale+'/joint/daerim'+n+'"')[1].split('</a>')[0]
       assert.ok(link.includes(title)&&link.includes(art))
     }
     assert.ok(card.split('data-project="')[1].split('"')[0].includes(title))
   }
 }
})

test('Program archive keeps all eleven listings, excludes unapproved art and supplies local art in all languages',async()=>{
 for(let lang=0;lang<3;lang++){
  ctx.lang=lang
  const wall=index('programs')
  for(const title of catalog.past)assert.ok(wall.includes(title[lang]),title[lang])
  const links=[...wall.matchAll(/data-work="([^"]+)"/g)]
  assert.equal(links.length,9)
  assert.doesNotMatch(wall,/october-draft|program-archive\/forest/)
  assert.match(wall,/joint\/forest/)
  const approved=new Set(['after','ai','books','drama','feel','fruit','heart','lake','read','walk2','walk3'])
  const seen=new Set()
  for(const [,id] of links){
   const page=detail('programs',id)
   assert.match(page,/archiveWarning/)
   assert.doesNotMatch(page,/booking.naver.com/)
   assert.match(page,/blog.naver.com\/gaeddirang085/)
   for(const [,img] of page.matchAll(/src="(\/assets\/program-archive\/[^"]+)"/g)){seen.add(img.split("/").pop().split(".")[0]);assert.ok((await readFile(new URL(img.slice(1),root))).length>1000)}
  }
  assert.deepEqual(seen,approved)
 }
})

test('Each exhibit has a label and companion links resolve to actual titles in every language',()=>{
 for(let lang=0;lang<3;lang++){
   ctx.lang=lang
   const page=index('design')
   assert.equal((page.match(/class="exhibitLabel"/g)||[]).length,23)
   let links=0
   for(const [,tab,id] of page.matchAll(/href="#gallery\/\w+\/(design|press)\/([^"]+)" data-work=/g)){
     const item=detail(tab,id)
     const target=item.match(/class="companion" href="#gallery\/\w+\/(design|press)\/([^"]+)"/)
     if(target){links++;assert.match(detail(target[1],target[2]),/data-project=/)}
   }
   assert.equal(links,11)
 }
})
