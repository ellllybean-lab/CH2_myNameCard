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








