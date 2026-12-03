// 함수 Function

const a = "전역변수";
/**  
  funcion 함수명 (파라메터명, ...) {
  return 반환 값 
  } 
 */
function getWeatherData() {
  const b = "오늘 날씨";
  if (true) {
    const c = "if문 내에서 선언된 변수";
    console.log(b);
    console.log(c);
  }
}

getWeatherData();
