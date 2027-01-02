// 지금 내는 요금과 앤텔레콤 후불 요금을 비교한다. 적은 금액은 어디에도 보내거나 저장하지 않는다.
function saving(text, price, name){
  const now = +String(text).replace(/[^0-9]/g, "");
  if(!now) return "";
  if(now < 1000) return "원 단위로 적어 주세요. 5만 5천 원이면 55000이에요.";
  const d = now - price, w = n => n.toLocaleString("ko-KR") + "원";
  if(d < 1000) return "<b>지금 요금을 그대로 쓰는 편이 나아요.</b> " + name + "는 월 " + w(price) + "이라 줄어드는 돈이 거의 없어요.";
  return "<b>한 달에 " + w(d) + ", 1년이면 " + w(d * 12) + " 줄어요.</b> " + name + " 월 " + w(price) + "과 비교한 값이에요.";
}
if(typeof document !== "undefined"){
  const f = document.getElementById("calc"), out = f.querySelector("output"), won = f.won, use = f.use; let sent;
  const run = () => {
    const o = use.selectedOptions[0]; out.innerHTML = saving(won.value, +o.value, o.dataset.name);
    if(out.textContent && !sent && window.gtag){ sent = 1; gtag("event", "calc_use"); }
  };
  f.addEventListener("input", run); f.addEventListener("submit", e => { e.preventDefault(); run(); });
}
if(typeof module !== "undefined"){
  const a = require("assert");
  a.match(saving("55,000", 17900, "LG 7GB+"), /37,100원, 1년이면 445,200원/); a.match(saving("18000", 17900, "LG 7GB+"), /그대로/); a.match(saving("55", 17900, "x"), /원 단위/); a.equal(saving("", 1, "x"), ""); a.match(saving("18900", 17900, "x"), /한 달에 1,000원/);
  console.log("계산 확인");
}
