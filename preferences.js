(() => {
  const root = document.documentElement;
  const config = window.SITE_CONFIG || {};
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch (_) {} };
  const read = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const themeToggle = document.querySelector('.theme-toggle');
  const languageToggle = document.querySelector('.language-toggle');
  function updateThemeLabel() {
    const dark = root.dataset.theme === 'dark';
    const label = root.lang === 'en' ? `Switch to ${dark ? 'light' : 'dark'} mode` : `${dark ? '라이트' : '다크'} 모드로 변경`;
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
  }
  function theme(value) {
    root.dataset.theme = value;
    updateThemeLabel();
    document.querySelector('meta[name="theme-color"]').content = value === 'dark' ? '#090d24' : '#f5f7ff';
  }
  themeToggle.addEventListener('click', () => { const value = root.dataset.theme === 'dark' ? 'light' : 'dark'; theme(value); save('site-theme', value); });
  theme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  const translations = {

  "인사 시스템 · 접근권한 검토": "HR system · Access review",
  "정보시스템 운영팀이 퇴직자 계정의 권한 회수 기록을 확인했습니다.": "IT operations verified the access revocation logs for former employees.",
  "DB 암호화 키 교체 주기 점검": "Database key rotation",
  "검토 필요 · 최근 교체일과 다음 교체 예정일을 정책 기준과 대조합니다.": "Review required · Compare the last and next rotation dates with policy.",
  "월별 이행 실적 · 5 / 20": "Monthly progress · 5 / 20",
  "20건 중 5건 완료 · 남은 15건은 담당자별로 기한을 확인합니다.": "5 of 20 completed · Check deadlines with the owners of the remaining 15 tasks.",
  "계정과 접근권한": "Accounts and access",
  "계정 부여·변경·회수 요청을 결재 기록과 연결해 권한 이력을 확인합니다.": "Trace access grants, changes and revocations to their approvals.",
  "개인정보 흐름도와 흐름표": "Personal data flows",
  "수집부터 파기까지 처리 단계별로 항목과 담당 부서를 대조합니다.": "Check data fields and responsible teams from collection to disposal.",
  "인증과 실태평가": "Certification and assessment",
  "공통 증적을 기준으로 ISMS-P와 ISO 27001의 관련 요구사항을 함께 검토합니다.": "Review related ISMS-P and ISO 27001 requirements using shared evidence.",
  "정보보호 업무 통합플랫폼": "Security management platform",
  "위험을 평가한 담당자와 조치를 승인한 검토자가 같은 이력을 확인합니다.": "Risk owners and reviewers share a single history of decisions.",
  "학습 앱과 지식 콘텐츠": "Learning apps and knowledge content",
  "소담영어와 생활 속 화학 프로젝트로 일상에서 배울 수 있는 도구를 만듭니다.": "Sodam English and everyday chemistry bring learning into daily life.",
  "소담영어 · 영어 순서대로 읽기": "Sodam English · Read in order",
  "An apple → is a fruit. 사과는 → 과일이에요. 앞에서 읽은 뜻에 다음 말 덩어리를 이어 봅니다.": "An apple → is a fruit. Build meaning one phrase at a time.",
  "생활 속 원소와 화학 · 개발 중": "Everyday chemistry · In development",
  "생활 속 물건을 출발점으로 원소와 물질의 성질을 탐구합니다.": "Explore elements and materials through everyday objects.",
  "원리부터 다시 설계하기": "Design from first principles",
  "기존 메뉴를 옮기기 전에 사용자가 끝내야 하는 일의 순서를 정합니다.": "Start with the tasks people need to finish before designing menus.",
  "한 번 기록하고 함께 쓰기": "Record once and reuse",
  "승인된 변경 내용을 관리대장과 증적 검토에 함께 활용합니다.": "Reuse approved changes in registers and evidence reviews.",
  "고객 데이터 비공개": "Customer data stays private",
  "제품 설명에는 고객 자료 대신 가상의 업무 사례를 사용합니다.": "Product demonstrations use fictional examples to protect customer data.",
  "업무 설계": "Workflow design",
  "도입 · 프로젝트 문의하기": "Discuss a project",
  "MIRONU LAB · 소담 문의": "MIRONU LAB · Sodam"
,

    '기술을 이해하고, 조직의 신뢰를 지킵니다.':'Understanding technology. Protecting organizational trust.', '보안의 빈틈을 찾고, 실행 가능한 답을 만듭니다.':'Identify the gaps. Build a practical way forward.',
    '보안 제품':'Security products', '보안 컨설팅':'Security consulting', '도입 문의':'Get in touch', '보안 정책·이행 관리':'Security Policy & Execution Management', '정책에서 실행까지 연결하는 보안 관리':'Connecting security policies to everyday action', '제품 둘러보기':'Explore products',
    '정책이 현장의 실행으로':'From security policy', '이어질 수 있도록.':'to everyday action.', '조직의 보안 업무를 위한 제품을':'Products for your security workflows,', '하나씩 준비합니다.':'developed one at a time.', '규정을 보관하는 데서 한 걸음 더.':'Go beyond storing policies.', '정책과 담당 업무, 이행 기록을 연결해':'Connect policies, assigned tasks, and execution records', '보안 업무를 한곳에서 관리하는 제품입니다.':'to manage security work in one place.', '제품 상담하기':'Discuss this product', '정책과 기준':'Policies and standards', '조직의 정책·지침·절차를 일관된 기준으로 관리하는 방향을 검토합니다.':'Exploring a consistent approach to managing organizational policies, guidelines, and procedures.', '업무와 이행':'Tasks and execution', '보안 과제와 담당 업무, 수행 현황을 연결하는 흐름을 설계합니다.':'Designing a workflow that connects security tasks, ownership, and progress.', '기록과 점검':'Records and reviews', '수행 기록을 모으고 점검에 활용할 수 있는 관리 방식을 구체화합니다.':'Defining how execution records can be collected and used in reviews.',
    '회사 소개':'Company', '기술을 이해하고,':'Understanding technology.', '조직의 신뢰를 지킵니다.':'Protecting organizational trust.', '정부기관과 기업을 위한':'For public institutions and enterprises.', '보안 컨설팅 · 소프트웨어 파트너.':'Your security consulting and software partner.',
    '진단에서 도입까지,':'From assessment to adoption,', '보안을 하나의 흐름으로.':'a connected approach to security.', '각 조직의 업무와 운영 환경에서 출발합니다. 보안 과제를 구체화하는 컨설팅과 프로그램 도입을 연결해, 실행할 수 있는 개선 방향을 함께 찾습니다.':'We start with your business and operating environment. By connecting security consulting with software adoption, we work with you to identify practical improvements.', '협업 문의하기':'Work with us',
    '회사명':'Company name', '대상 고객':'Who we serve', '정부기관 · 공공기관 · 기업':'Government · Public institutions · Enterprises', '사업 분야':'Business areas', '보안 컨설팅 · 보안 진단 · 프로그램 판매':'Security consulting · Assessments · Software sales', '협업 범위':'Engagement scope', '현황 분석부터 도입 검토 및 후속 지원 협의까지':'From current-state analysis to adoption planning and follow-up support discussions',
    '함께 일할 때 지키는 세 가지 원칙':'Three principles that guide our work', '맥락을 먼저':'Context first', '같은 기술도 환경에 따라 답이 달라집니다. 업무와 자산, 운영 조건을 먼저 살핍니다.':'The right approach depends on the environment. We begin with your business, assets, and operational context.', '명확한 소통':'Clear communication', '범위와 결과물을 구체적으로 합의하고, 위험과 개선 우선순위를 이해하기 쉽게 전달합니다.':'We agree on scope and deliverables, and communicate risks and improvement priorities clearly.', '실행의 연결':'Continuity in action', '진단의 결과가 실제 개선으로 이어지도록, 도입과 운영에 필요한 다음 단계를 함께 검토합니다.':'We explore the next steps for adoption and operations so assessment findings can lead to practical improvements.',
    '맨 위로 ↑':'Back to top ↑', '본문으로 바로가기':'Skip to content', '메뉴':'Menu', '전문 분야':'Expertise', '소프트웨어':'Software', '수행 방식':'Our approach', '프로젝트 문의':'Contact us',
    '복잡한 위협 앞에,':'When threats are complex,', '명확한':'bring clarity to', '보안의 기준.':'your security.',
    '조직의 환경을 이해하는 컨설팅부터':'From consulting that understands your organization', '현장에서 작동하는 소프트웨어까지.':'to software that works in practice.', '정부기관과 기업의 안전한 내일을 설계합니다.':'Building a safer tomorrow for public institutions and enterprises.',
    '보안 과제 상담하기':'Discuss your security needs', '전문 분야 살펴보기':'Explore our expertise', '다층적 보호, 하나의 방향':'Layered protection. One direction.',
    '보안의 시작은 기술보다':'Security begins with', '조직을 이해하는 일입니다.':'understanding your organization.', '환경을 읽고':'Understand the context', '위험을 정의하고':'Define the risks', '실행으로 연결합니다':'Turn insight into action',
    '보안의 빈틈을 찾고,':'Identify the gaps.', '실행 가능한 답을 만듭니다.':'Build a practical way forward.', '기술과 관리 체계를 함께 살펴':'We review technology and governance together', '조직에 필요한 보안 과제를 구체화합니다.':'to define the security priorities that matter.',
    '보안 진단 · 취약점 분석':'Security assessments', '시스템과 서비스의 위험 요소를 점검하고, 대응 우선순위와 개선 방향을 제안합니다.':'Assess risks across systems and services, with clear priorities and recommendations for improvement.',
    '웹·애플리케이션 보안 점검':'Web and application security reviews', '인프라·운영 환경 진단':'Infrastructure and operational assessments', '취약점 개선 및 이행 점검':'Remediation and follow-up reviews',
    '정보보호 컨설팅':'Security consulting', '업무와 자산의 특성을 바탕으로 정보보호 정책과 관리 체계의 개선 방향을 설계합니다.':'Shape security policies and governance around your business processes and information assets.',
    '정보보호 현황 및 격차 분석':'Security maturity and gap analysis', '보안 정책·운영 절차 수립':'Security policies and operating procedures', '중장기 정보보호 로드맵':'Strategic security roadmaps',
    '보안 소프트웨어':'Security software', '반복되는 보안 업무를 줄이고 운영의 가시성을 높이는 프로그램의 도입을 지원합니다.':'Support software adoption to reduce repetitive security tasks and improve operational visibility.',
    '보안 프로그램 판매·도입 상담':'Software licensing and adoption consultation', '조직 환경에 맞는 적용 검토':'Deployment planning for your environment', '활용 및 운영 지원 협의':'Usage and operational support planning',
    '보안 전략을':'Turn security strategy', '일상의 도구로.':'into everyday tools.', '좋은 보안은 현장에서 이어져야 합니다.':'Effective security must work in practice.', '조직의 보안 과제와 운영 환경을 바탕으로':'Starting with your security needs and operating environment,', '적합한 소프트웨어와 도입 방향을 함께 검토합니다.':'we explore the right software and adoption approach together.',
    '소프트웨어 도입 문의':'Discuss software adoption', '제품별 기능·라이선스·지원 범위는 상담 시 안내합니다.':'Product features, licensing, and support scope are discussed during consultation.',
    '진단과 분석':'Assess and analyze', '소프트웨어 적용':'Enable with software', '운영과 개선':'Operate and improve', '조직의 환경에 맞는 연결, 지속 가능한 보안.':'Connected to your environment. Built for sustainable security.',
    '처음부터 끝까지,':'A clear process,', '명확한 과정으로.':'from start to finish.', '과제의 범위와 결과물을 먼저 합의하고,':'We agree on scope and deliverables first,', '실무에서 활용할 수 있는 방향을 제안합니다.':'then recommend steps your team can put into practice.',
    '환경 이해':'Understand', '조직의 업무, 시스템 환경과':'Understand your business and systems,', '현재의 보안 과제를 확인합니다.':'and identify your current security needs.', '범위 설계':'Define the scope', '수행 범위와 일정, 산출물 및':'Define scope, timelines, deliverables,', '협업 방식을 구체화합니다.':'and how we will work together.',
    '진단 · 실행':'Assess and execute', '합의된 범위에 따라 분석하고':'Analyze within the agreed scope', '개선 과제와 실행 방안을 도출합니다.':'and develop practical improvement actions.', '결과 · 후속 지원':'Share and support', '결과와 우선순위를 공유하고':'Share findings and priorities,', '후속 지원 범위를 협의합니다.':'and agree on follow-up support.',
    '지금 마주한 보안 과제,':'Your next security challenge.', '함께 이야기해 보세요.':'Let’s work through it together.', '컨설팅, 프로그램 도입, 사업 협력에 대한':'For consulting, software adoption,', '문의 내용을 이메일로 보내주세요.':'or business partnerships, get in touch by email.',
    '현재 문의 이메일을 이용할 수 없습니다.':'The contact email is currently unavailable.', '메일 앱이 열리지 않으면 위 이메일 주소로 직접 보내주세요.':'If your mail app does not open, email the address above directly.',
    '문의 분야':'Inquiry type', '보안 컨설팅 문의':'Security consulting', '보안 진단 문의':'Security assessment', '사업 협력 및 기타 문의':'Partnerships and other inquiries', '문의 내용':'Your message',
    '입력 내용은 서버에 저장되지 않습니다. 버튼을 누르면 기기의 메일 앱이 열립니다. 민감한 정보는 입력하지 마세요.':'Your message is not stored on a server. The button opens your mail app. Please do not include sensitive information.', '메일 앱으로 문의하기':'Open in mail app', '맨 위로':'Back to top'
  };
  Object.assign(translations, {
  "보안 컨설팅 · 소프트웨어": "Security consulting & software",
  "공공기관과 기업의": "For public institutions and enterprises,",
  "보안 업무를 진단하고,": "we assess security needs",
  "보안 도구를 제공합니다.": "and provide security tools.",
  "보안 진단과 정보보호 컨설팅, 보안 프로그램 도입을 지원합니다.": "Security assessments, information security consulting, and software adoption support.",
  "현재 필요한 업무와 검토 중인 과제를 알려주세요.": "Tell us what you need to assess or improve.",
  "상담 문의": "Contact us",
  "컨설팅 안내": "Consulting services",
  "보안 관리": "Security management",
  "정책": "Policy",
  "기술": "Technology",
  "운영": "Operations",
  "어떤 업무가 필요하신가요?": "What do you need help with?",
  "진단이 필요한 시스템부터 정리하고 싶은 보안 업무까지,": "From systems that need assessment to security workflows,",
  "상담을 통해 수행 범위를 정합니다.": "we define the scope with you.",
  "웹·애플리케이션과 인프라의 보안 진단,": "Web, application, and infrastructure assessments,",
  "정보보호 정책과 운영 절차 검토": "security policy and operating procedure reviews",
  "보안 정책·이행 관리 제품 소개와": "Security Policy & Execution Management",
  "프로그램 도입 상담": "and software adoption inquiries",
  "보안 컨설팅과": "We are preparing security consulting",
  "소프트웨어 도입 지원": "and software adoption support.",
  "기관과 기업의 보안 업무를 돕습니다.": "Supporting security work in institutions and enterprises.",
  "정부기관과 기업을 대상으로 보안 진단·컨설팅과 보안 소프트웨어 도입을 지원합니다. 상담 시 조직의 환경과 필요한 업무를 확인하고, 수행 범위와 결과물, 지원 조건을 협의합니다.": "We support security assessments, consulting, and software adoption for public institutions and enterprises. During consultation, we review your environment and needs, and agree on scope, deliverables, and support terms.",
  "업무를 시작하기 전에": "Before work begins",
  "범위와 결과물을 먼저 정합니다.": "Agree on scope and deliverables first.",
  "점검 대상, 일정, 산출물을 협의한 뒤 업무를 진행합니다. 추가 요청이나 범위 변경이 생기면 별도로 논의합니다.": "We agree on assessment targets, timelines, and deliverables before starting. Additional requests and scope changes are discussed separately.",
  "진단과 제품 도입을 구분해 안내합니다.": "Clarify consulting and product adoption separately.",
  "컨설팅 수행 범위와 프로그램의 기능·라이선스·운영 지원 조건을 각각 확인할 수 있도록 안내합니다.": "We explain consulting scope separately from software features, licensing, and operational support terms.",
  "점검할 대상을 정하고,": "Define what to assess.",
  "개선할 내용을 확인합니다.": "Identify what to improve.",
  "시스템 보안 진단과 정보보호 관리 체계 검토를 지원합니다.": "We support system security assessments and security management reviews.",
  "세부 항목과 결과물은 상담 시 협의합니다.": "Detailed scope and deliverables are agreed during consultation.",
  "도입 안내": "Adoption guidance",
  "수행 방식": "Our approach",
  "문의": "Contact",
  "제품 구성": "Product scope",
  "제품 소개": "Product overview",
  "보안 업무에 필요한 도구": "Tools for security work",
  "제품별 소개와 제공 범위를 순차적으로 안내합니다.": "Product information and scope will be published as each product is prepared.",
  "도입을 검토하고 계신가요?": "Considering adoption?",
  "운영 환경과 필요한 기능을 알려주시면 적용 범위와 지원 조건을 함께 검토합니다.": "Tell us your environment and required features so we can review the deployment scope and support terms.",
  "제품 도입 문의": "Product inquiries",
  "어떤 업무를 검토하고 계신가요?": "What are you planning?",
  "상담부터 결과 전달까지": "From consultation to delivery",
  "수행 범위와 일정을 문의해 주세요.": "Ask about scope and timelines."
});
  // Translate individual text nodes to preserve links, icons, form values, and layout.
  const nodes = [];
  Object.assign(translations, {
  "정보보호": "Information Security",
  "통합플랫폼": "Platform",
  "어떤 자산에 위험이 있는지, 누가 조치를 맡았는지,": "See which assets are at risk, who owns each action,",
  "무엇으로 완료를 확인할지 한곳에서 관리합니다.": "and what evidence confirms completion.",
  "플랫폼 살펴보기": "Explore the platform",
  "도입 문의": "Get in touch",
  "위험을 찾은 다음이 중요합니다.": "What happens after you identify a risk?",
  "하나의 보안 과제가 어떻게 이행 실적으로 이어지는지 확인해 보세요.": "Follow one security task from assessment to monthly reporting.",
  "업무 흐름 자세히 보기": "Explore the workflow",
  "정보보호 컨설팅": "Security consulting",
  "조직의 업무 환경과 관리체계를 검토하고, 우선순위에 따라 개선할 과제와 담당 부서를 정리합니다.": "We review your operating environment and management practices, then prioritize improvements and identify responsible teams.",
  "컨설팅 안내": "Consulting services",
  "일상에서 발견한 아이디어를 소프트웨어로 만듭니다.": "We build software around ideas drawn from daily life.",
  "자산과 위험 평가": "Assets and risks",
  "조치 계획 수립": "Action planning",
  "증적과 검토": "Evidence review",
  "월별 이행 실적": "Monthly results",
  "정보보호 계획": "Security plan",
  "가상 업무 예시": "Illustrative example",
  "인사 시스템의 권한 검토": "Review access to the HR system",
  "부서 이동 후에도 이전 업무 권한이 남을 수 있습니다. 해당 자산에 연결된 위험과 관리 기준을 함께 확인합니다.": "Employees may retain access from a previous role after a transfer. Review the risk and the controls associated with the asset.",
  "관리 자산": "Asset",
  "인사 시스템": "HR system",
  "검토 항목": "Review item",
  "인사이동 시 접근권한 변경": "Access changes on transfer",
  "담당자와 기한 지정": "Assign an owner and due date",
  "인사이동 명단과 현재 권한을 대조하는 업무를 계획에 넣고 담당 부서와 완료 기한을 정합니다.": "Add a task to compare employee transfers against current permissions. Set a team and deadline.",
  "담당 부서": "Owner",
  "정보시스템 운영팀": "IT operations",
  "완료 기한": "Due date",
  "6월 30일": "June 30",
  "조치 결과와 증적 확인": "Verify the evidence",
  "담당자가 권한 변경 내역을 등록합니다. 검토자는 조치 내용을 확인하고 판단 근거를 남깁니다.": "The owner records access changes. The reviewer checks the actions and documents the reasoning behind the decision.",
  "완료 증적": "Evidence",
  "접근권한 검토 기록": "Access review record",
  "검토 결과": "Review result",
  "6월 24일 완료": "Completed June 24",
  "6월에 마친 과제 확인": "Review completed actions in June",
  "권한 검토 과제는 완료일 기준으로 6월 실적에 포함됩니다. 다시 열린 과제는 완료 건수에서 빠집니다.": "The review counts toward June based on its completion date. Reopened items are excluded from the completed count.",
  "전체 관리대상": "Total in scope",
  "20건": "20 tasks",
  "6월 완료": "Completed in June",
  "5건 · 25%": "5 tasks · 25%",
  "소담영어": "Sodam English",
  "그림과 소리로 배우는 초등 영어": "English for children through pictures and sound",
  "정보보호 통합플랫폼": "Information Security Platform",
  "자산별 위험을 평가하고 담당자를 지정한 뒤, 이행 증적과 실적을 같은 기준으로 관리하는 ISMS 업무 플랫폼을 개발하고 있습니다.": "We are developing an ISMS platform that connects asset risk assessments, task ownership, evidence and reporting.",
  "보안 정책·이행 관리": "Security policy and implementation",
  "수행 방식": "Our approach",
  "조직의 보안 기준을 실제 업무와 연결하고, 이행 여부를 확인할 수 있는 기록을 남깁니다.": "Connect policies to daily work and keep a record of what was done.",
  "자산과 관리 기준": "Assets and controls",
  "관리할 자산을 정리하고 공통 위협과 관련 통제항목을 연결합니다.": "Organize assets and map common threats to applicable controls.",
  "위험분석과 평가": "Risk assessment",
  "자산별 평가 결과를 바탕으로 조치할 대상을 검토하고, 재검토 시 결정과 사유를 기록합니다.": "Review actions based on the assessment of each asset. Record decisions and rationale when reassessing tasks.",
  "조치할 과제에 담당자와 일정을 지정하고, 완료 내역과 분야별 이행률을 확인합니다.": "Assign owners and deadlines, review completed work and track progress by area.",
  "증적과 보고서": "Evidence and reporting",
  "항목별로 증적과 작성 이력을 관리합니다. 화면과 보고서는 같은 버전의 데이터를 사용합니다.": "Maintain evidence and revision history for each item. The interface and reports use the same data version.",
  "업무 예시 보기": "See a worked example",
  "미로누는 공공기관과 기업의 정보보호 업무를 위한 소프트웨어를 개발합니다.": "Mironu develops information security software for public institutions and enterprises.",
  "담당자가 바뀌어도 과제의 근거와 진행 상황을 이어서 확인할 수 있도록 업무 기록을 연결합니다.": "We connect records so new owners can see the rationale and status of each task.",
  "미로누가 직접 기획하고 개발하는 독립 서비스입니다.": "Independent products designed and built by Mironu.",
  "아이들이 그림을 누르고 낱말과 말 덩어리를 들으며 문장의 뜻을 알아가는 영어 학습 앱입니다. 첫 수업을 웹에서 체험해 보세요.": "Children tap pictures and listen to words and phrases to understand sentences. Try the first lesson online.",
  "보안 플랫폼": "Platform"
});
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script,style,[data-company],.preferences')) continue;
    const key = node.textContent.trim();
    if (translations[key]) nodes.push({ node, original: node.textContent, english: node.textContent.replace(key, translations[key]) });
  }
  // Option values remain Korean internally so topic shortcuts work in both languages.
  document.querySelectorAll('option').forEach(option => { option.value = option.textContent; });
  const attributes = [
    ['.brand[aria-label]', 'aria-label', 'Home'], ['.menu-toggle', 'aria-label', 'Open menu'], ['#navigation', 'aria-label', 'Main navigation'],
    ['#inquiry-message', 'placeholder', 'Tell us your organization, security needs, and preferred timeline.'],
    ['.security-art', 'aria-label', 'Concept illustration of layered security boundaries protecting core assets'],
    ['.solution-diagram', 'aria-label', 'A process connecting assessment findings to software adoption and operational improvement']
  ].map(([selector, attr, en]) => { const el = document.querySelector(selector); return el ? { el, attr, en, ko: el.getAttribute(attr) } : null; }).filter(Boolean);
  function language(value) {
    root.lang = value;
    nodes.forEach(({node, original, english}) => { node.textContent = value === 'en' ? english : original; });
    attributes.forEach(({el,attr,en,ko}) => el.setAttribute(attr, value === 'en' ? en : ko));
    const name = value === 'en' ? (config.companyNameEn || config.companyName || 'mironu') : (config.companyName || '미로누');
    document.querySelectorAll('[data-company]').forEach(el => { el.textContent = name; });
    document.title = `${value === 'en' ? document.body.dataset.titleEn : document.body.dataset.titleKo} | ${name}`;
    document.querySelector('meta[name="description"]').content = value === 'en' ? 'Mironu connects asset and risk assessments with action plans, evidence and monthly reporting.' : '미로누의 정보보호 통합플랫폼은 자산과 위험 평가, 조치 계획, 증적과 월별 이행 실적을 연결합니다.';
    document.querySelector('.language-code').textContent = value === 'en' ? 'EN' : 'KR';
    const languageLabel = value === 'en' ? '한국어로 변경' : 'Switch to English';
    languageToggle.setAttribute('aria-label', languageLabel);
    languageToggle.title = languageLabel;
    updateThemeLabel();
    const status = document.querySelector('#email-status');
    if (status) status.textContent = document.querySelector('[data-email-link]:not([hidden])') ? (value === 'en' ? 'If your mail app does not open, email the address above directly.' : '메일 앱이 열리지 않으면 위 이메일 주소로 직접 보내주세요.') : (value === 'en' ? 'The contact email is currently unavailable.' : '현재 문의 이메일을 이용할 수 없습니다.');
  }
  languageToggle.addEventListener('click', () => { const value = root.lang === 'en' ? 'ko' : 'en'; language(value); save('site-language', value); });
  language(read('site-language') === 'en' ? 'en' : 'ko');
})();
