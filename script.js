// ==========================================
// 포트폴리오 웹사이트 자바스크립트 (script.js)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // ------------------------------------------
    // 1. 탭 선택 및 콘텐츠 전환 기능
    // ------------------------------------------
    
    // HTML에서 모든 메뉴 버튼 요소와 탭 콘텐츠 섹션을 가져옵니다.
    const menuButtons = document.querySelectorAll('.menu-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    menuButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 클릭된 버튼에 매핑된 대상 섹션 ID(data-target 속성 값)를 획득합니다.
            const targetId = button.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            
            // 만약 현재 이미 선택되어 활성화된 탭을 다시 누른 것이라면,
            // 탭을 닫고 초기 메인(표지) 화면으로 돌아가게 만듭니다. (토글 효과)
            if (button.classList.contains('active')) {
                button.classList.remove('active');
                targetSection.classList.remove('active');
                return;
            }
            
            // (1) 기존에 활성화되어 있던 다른 모든 버튼과 콘텐츠에서 'active' 클래스를 제거합니다.
            menuButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // (2) 새로 선택한 버튼과 대상 탭 콘텐츠 섹션에 'active' 클래스를 부여합니다.
            button.classList.add('active');
            targetSection.classList.add('active');
            
            // (3) 콘텐츠가 표시될 때 화면을 탭 시작 부분으로 부드럽게 스크롤해줍니다. (사용자 경험 개선)
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // ------------------------------------------
    // 2. 파스텔톤 배경색 변경 기능
    // ------------------------------------------
    
    // 파스텔 톤 색상 리스트
    const pastelColors = [
        '#FDE2E4', // 연한 핑크
        '#F8EDEB', // 피치 크림 (기본색)
        '#E3F2FD', // 연한 블루
        '#E8F5E9', // 연한 그린
        '#FFF3CD', // 연한 옐로우
        '#F3E8FF', // 연한 퍼플
        '#DFF6FF'  // 연한 하늘색
    ];
    
    // 직전 배경색 기록 변수 (초기값: style.css 기본 배경인 피치 크림)
    let currentBackgroundColor = '#F8EDEB';
    
    // 배경색 변경 버튼 요소 가져오기
    const colorChangeBtn = document.getElementById('change-bg-btn');
    
    // 동일하지 않은 파스텔 랜덤 색상을 반환하는 함수
    function getRandomPastelColor() {
        let selectedColor = currentBackgroundColor;
        
        while (selectedColor === currentBackgroundColor) {
            const randomIndex = Math.floor(Math.random() * pastelColors.length);
            selectedColor = pastelColors[randomIndex];
        }
        
        currentBackgroundColor = selectedColor;
        return selectedColor;
    }
    
    // 버튼 클릭 이벤트 리스너 등록
    colorChangeBtn.addEventListener('click', () => {
        const newBgColor = getRandomPastelColor();
        document.body.style.backgroundColor = newBgColor;
    });

});
