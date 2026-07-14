// ==========================================
// 설정 변수 (추후 쇼핑몰 오픈 시 링크 변경 용도)
// ==========================================
const CONFIG = {
    // 카카오톡 오픈채팅방 링크
    kakaoTalkLink: 'https://open.kakao.com/o/example',
    
    // 전화번호 (숫자만 기입)
    phoneNumber: '010-1234-5678',
    
    // 추후 스마트스토어 링크 등으로 대체 가능
    // storeLink: 'https://smartstore.naver.com/example'
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. 하단 고정 바 링크 세팅
    const btnCall = document.getElementById('btn-call');
    const btnKakao = document.getElementById('btn-kakao');
    
    if (btnCall) {
        // 모바일 기기에서 탭 시 즉시 전화걸기 실행
        btnCall.href = `tel:${CONFIG.phoneNumber.replace(/-/g, '')}`;
    }
    
    if (btnKakao) {
        // 카카오톡 링크
        btnKakao.href = CONFIG.kakaoTalkLink;
        btnKakao.target = '_blank';
    }

    // 2. 스크롤 애니메이션 (Fade-in)
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // 요소가 15% 보일 때 애니메이션 실행
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // 한 번만 실행
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // 3. FAQ 아코디언 로직
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // 다른 열린 아코디언 닫기 (선택적)
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });
            
            // 현재 아코디언 토글
            item.classList.toggle('active');
            const answer = item.querySelector('.faq-answer');
            
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }
        });
    });
});
