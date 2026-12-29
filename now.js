// 지금 신청을 받는 시간인지 한국 시각으로 알려 준다.
// 새 번호 매일 08:00~21:50. 번호이동 10:00~19:50, 일요일·1월 1일·설날과 추석 당일은 쉼 (앤텔레콤 신청 안내, KTOA 번호이동 업무시간).
// shortcut: 설날·추석 날짜는 2029년까지만 적음, 2029년 9월 전에 다음 해 날짜를 더한다.
const REST={"2027-02-07":"설날","2027-09-15":"추석","2028-01-27":"설날","2028-10-03":"추석","2029-02-13":"설날","2029-09-22":"추석"};
function nowRows(ms){
  const k=n=>new Date(ms+9*36e5+n*864e5),   // n일 뒤의 한국 시각을 UTC 칸에 담아 읽는다
    rest=n=>{const s=k(n).toISOString().slice(0,10);return k(n).getUTCDay()===0?"일요일":s.endsWith("-01-01")?"1월 1일":REST[s]||"";},
    m=k(0).getUTCHours()*60+k(0).getUTCMinutes();
  const fresh=m<480?"오늘 08:00부터 받아요":m<1310?"":"내일 08:00부터 받아요";
  let n=m<1190?0:1,why="";
  while(rest(n)){why=why||rest(n);n++;}
  const day=n===0?"오늘":n===1?"내일":"일월화수목금토"[k(n).getUTCDay()]+"요일",
    move=n===0&&m>=600?"":day+" 10:00부터 "+(why?`(${why} 쉼)`:"받아요");
  return [[!fresh,fresh||"지금 신청 받아요 (21:50까지)"],[!move,move||"지금 신청 받아요 (19:50까지)"]];
}
if(typeof document!=="undefined"){
  const box=document.getElementById("now"),later=document.getElementById("later");
  const show=()=>{
    const rows=nowRows(Date.now());
    rows.forEach(([on,text],i)=>{const li=box.children[i];li.className=on?"on":"off";li.lastElementChild.textContent=text;});
    if(later)later.hidden=rows[0][0];
  };
  if(box){show();setInterval(show,6e4);}
}
