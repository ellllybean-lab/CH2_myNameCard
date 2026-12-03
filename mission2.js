// 1단계 회원정보 출력하기 

const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true

console.log(
    `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`
);

// 2단계 나이 구분과 기본요금

const age = Number(ageText);
console.log(typeof ageText, typeof age);

let ageGroup;
let basefee;

if (age <= 19) {
    ageGroup = "청소년";
    basefee = 40000;}

    else if (age <= 64) {
    ageGroup = "성인";
        basefee = 60000;}

    else{
    ageGroup = "경로";
    basefee = 30000;}
    
console.log(`구분: ${ageGroup} / 기본 요금: ${basefee}원`)


// 3단계 주말반과 할인

let classday;
let exfee;

switch (day) {
    case "토":
    case "일":
        classday = "주말반";
        exfee = 5000;
        break
    default:
        classday = "평일반";
        exfee = 0;
}
let fee = basefee + exfee;

if (isMember) {
    fee = Math.round(fee * 0.9)
    if (hasCoupon) {
        fee -= 5000;
    }
}

let memberText; 

if (isMember) {
    memberText = "회원";
}
    else {
        memberText = "비회원";
    }
console.log(`${course} ${classday} . ${memberText} → 월 수강료 ${fee}원`);


// 4 단계 누적 수강료

// 개월 수 누적 수강료 
let sum = 0;
for (let i = 1; i < 6; i++){
    sum += fee;
    console.log(`${i}개월: ${sum}원`);
}


// 총 수강료 
let total = 0;
let months = 0;
while (total < 300000) {
    total += fee;
    months++;
}
console.log (`${months}개월쨰에 누적${total}원으로 30만원 이상이 됩니다.`);

console.clear();
// step 5 - 요금 규칙을 함수로 나누기

// 호이스팅 확인
//파일 맨 위, 즉 getBaseFee 선언보다 위에서 getBaseFee(17)을 호출해 출력하세요.
// 함수 선언문은 호이스팅되므로 정상 실행됩니다
console.log(`호이스팅 확인: ${getBaseFee(17)}원`);

function getBaseFee(age) {
    if (age <= 19) return 40000;
    if (age <= 64) return 60000;
    return 30000;
}
// 2. 이수영("17", "토", 회원, 쿠폰 있음)의 수강료를 출력하세요.
function applyDiscount(fee, isMember, hasCoupon = false) {
    if (isMember) {
        return fee * 0.9
    }
    return fee;
}
console.log(applyDiscount(45000))



// 3. 김칸트("30", "화", 회원)는 네 번째 인수를 생략하고 calcFee를 호출하세요.
// applyDiscount의 기본값 hasCoupon = false가 적용되어야 합니다.

// 4. 정우주("abc", "월", 비회원, 쿠폰 없음)는
// 널 병합 연산자를 사용해 calcFee(...) ?? "나이를 확인해 주세요"의 결과를 출력하세요.



// console.log(이수영: 원)
// console.log(김칸트: 원)
// console.log(정우주: 원)
