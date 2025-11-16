// 커피챗 신청 함수
function openCoffeeChat() {
    // 구글 폼 링크
    const googleFormLink = 'https://forms.gle/HkZXvTkiWm6ERbye9';
    
    // 새 탭에서 구글 폼 열기
    window.open(googleFormLink, '_blank');
}

// 스크롤 애니메이션 - Intersection Observer를 사용한 부드러운 효과
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 카드 요소들 감시
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        observer.observe(card);
    });

    // 버튼에 클릭 피드백 추가
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    }

    // 스무스 스크롤 개선
    addSmoothScroll();

    // 모바일 터치 피드백
    addTouchFeedback();
});

// 스무스 스크롤 함수
function addSmoothScroll() {
    document.documentElement.style.scrollBehavior = 'smooth';
}

// 모바일 터치 피드백 함수
function addTouchFeedback() {
    const interactiveElements = document.querySelectorAll('.card, .cta-button');
    
    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.opacity = '0.9';
        });
        
        element.addEventListener('touchend', function() {
            this.style.opacity = '1';
        });
    });
}

// 스크롤 위치 감지하여 패럴렉스 효과 (선택사항)
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }

    scrollTimeout = window.requestAnimationFrame(() => {
        const hero = document.querySelector('.hero');
        const scrolled = window.pageYOffset;
        
        if (hero && scrolled < window.innerHeight) {
            hero.style.backgroundPosition = `0 ${scrolled * 0.5}px`;
        }
    });
}, { passive: true });

// 페이지 로드 시 초기 애니메이션
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// 뷰포트 높이에 따른 동적 조정
function adjustLayoutForViewport() {
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
    
    if (vw < 480) {
        document.body.style.fontSize = '14px';
    } else if (vw < 768) {
        document.body.style.fontSize = '16px';
    } else {
        document.body.style.fontSize = '18px';
    }
}

adjustLayoutForViewport();
window.addEventListener('resize', adjustLayoutForViewport, { passive: true });

// 네트워크 상태 확인 및 피드백
window.addEventListener('online', () => {
    console.log('인터넷 연결됨');
});

window.addEventListener('offline', () => {
    console.log('인터넷 연결 끊김');
});

// 접근성 개선 - 키보드 네비게이션
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const focused = document.activeElement;
        if (focused === document.querySelector('.cta-button')) {
            openCoffeeChat();
        }
    }
});

// 성능 최적화 - 이미지 지연 로딩
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

