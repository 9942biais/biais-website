document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobile-toggle-btn');
  const navMenu = document.getElementById('nav-menu-bar');
  const portfolioGrid = document.getElementById('portfolio-grid-container');
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  // Process step nodes
  const processSteps = document.querySelectorAll('.timeline-step');
  const detailTitle = document.getElementById('detail-step-title');
  const detailBadge = document.getElementById('detail-badge-id');
  const detailQuestion = document.getElementById('detail-question-text');
  const detailActivities = document.getElementById('detail-activities-list');
  const detailOutputs = document.getElementById('detail-outputs-list');

  // Modal elements
  const modal = document.getElementById('project-detail-modal');
  const modalCloseX = document.getElementById('modal-close-btn-x');
  const modalCloseBackdrop = document.getElementById('modal-close-backdrop');
  const modalCloseFooter = document.getElementById('modal-footer-close-btn');
  
  const mCategory = document.getElementById('modal-project-category');
  const mType = document.getElementById('modal-project-type');
  const mTitle = document.getElementById('modal-project-title');
  const mSummary = document.getElementById('modal-project-summary');
  
  const metaPeriod = document.getElementById('meta-project-period');
  const metaScope = document.getElementById('meta-project-scope');
  const metaOutputs = document.getElementById('meta-project-outputs');
  const metaGoal = document.getElementById('meta-project-goal');
  
  const mTabButtons = document.querySelectorAll('.modal-nav-tab');
  const mCaseSections = document.querySelectorAll('.modal-case-section');

  // Modal Section Contents
  const mBriefRequest = document.getElementById('case-brief-request');
  const mBriefConstraints = document.getElementById('case-brief-constraints');
  const mBriefInitial = document.getElementById('case-brief-initial');
  
  const mDiscoverDesc = document.getElementById('case-discover-desc');
  const mDiscoverPlaceholders = document.getElementById('case-discover-placeholders');
  
  const mDefineProblem = document.getElementById('case-define-problem');
  const mDefineKeywords = document.getElementById('case-define-keywords');
  const mDefineConcept = document.getElementById('case-define-concept');
  const mDefinePalette = document.getElementById('case-define-palette');
  const mDefineDirection = document.getElementById('case-define-direction');
  
  const mDevelopDesc = document.getElementById('case-develop-desc');
  const mDevelopPlaceholders = document.getElementById('case-develop-placeholders');
  
  const mDeliverDesc = document.getElementById('case-deliver-desc');
  const mDeliverPlaceholders = document.getElementById('case-deliver-placeholders');
  
  const mFinalDesc = document.getElementById('case-final-desc');
  const mFinalPlaceholders = document.getElementById('case-final-placeholders');

  // --- Static Process Data (Double Diamond) ---
  const processData = {
    "0": {
      title: "Briefing / 의뢰 이해",
      badge: "Phase 0",
      question: "무엇을 의뢰받았는가?",
      activities: [
        "클라이언트 인터뷰 및 비즈니스 핵심 목표 청취",
        "기존 브랜드/제품의 핵심 요구사항 및 문제 파악",
        "일정, 예산, 디자인 가공 조건 및 기술적 제약조건 수립"
      ],
      outputs: [
        "Initial Brief (요구사항 정의서)",
        "Project Scope Definition (개발 영역 수립서)"
      ]
    },
    "1": {
      title: "Discover / 탐색",
      badge: "Phase 1 / Diverge",
      question: "무엇을 더 알아봐야 하는가?",
      activities: [
        "시장 트렌드 및 유관 산업 경쟁사 벤치마킹",
        "실제 사용자 행동 관찰 및 이해관계자 인터뷰",
        "디자인적 영감 수집 및 무드보드/CMF 방향 탐색"
      ],
      outputs: [
        "Research Insight Note (조사 인사이트 보고서)",
        "Visual Reference & Moodboard (시각 레퍼런스 및 무드보드)"
      ]
    },
    "2": {
      title: "Define / 정의",
      badge: "Phase 2 / Converge",
      question: "진짜 문제와 방향은 무엇인가?",
      activities: [
        "수집된 정보의 패턴 분석을 통한 진짜 문제(Root Cause) 재정의",
        "디자인 지향점, 핵심 감성 키워드 도출",
        "전략적 콘셉트 문장 및 컬러 팔레트, 톤앤매너 확정"
      ],
      outputs: [
        "Design Direction Statement (디자인 전략 기획서)",
        "Concept Keywords & Color Palette Guide"
      ]
    },
    "3": {
      title: "Develop / 발전",
      badge: "Phase 3 / Diverge",
      question: "어떤 해결안들이 가능한가?",
      activities: [
        "아이디어 시각화를 위한 썸네일 및 러프 스케치 전개",
        "핵심 아이디어 구체화를 위한 콘셉트 스케치 진행",
        "사용성 검토를 위한 2D/3D 레이아웃 및 디자인 시안(Draft) 비교 분석"
      ],
      outputs: [
        "Rough & Concept Sketches (아이디어 스케치북)",
        "Design Draft Alternatives (비교 검토용 시안 목록)"
      ]
    },
    "4": {
      title: "Deliver / 전달",
      badge: "Phase 4 / Converge",
      question: "어떤 안을 최종화하고 구현할 것인가?",
      activities: [
        "선택 시안 정밀화 (2D 그래픽 렌더링, 3D 기구 CAD 설계)",
        "실제 스케일 목업(Mock-up) 제작 및 프로토타입 사용성 검증",
        "생산 및 제작을 위한 최종 원고 데이터 정리 및 가이드북 작성"
      ],
      outputs: [
        "Final Design Outputs (최종 인쇄 원고 / 기구 렌더링)",
        "Brand/Product Guideline Specification (디자인 가이드라인)"
      ]
    }
  };

  // --- Header Scroll Effect ---
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.backgroundColor = 'rgba(250, 249, 246, 0.96)';
      header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
    } else {
      header.style.backgroundColor = 'rgba(250, 249, 246, 0.85)';
      header.style.boxShadow = 'none';
    }
  });

  // --- Mobile Menu Toggle ---
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      mobileToggle.classList.toggle('active');
    });
  }

  // Close mobile menu on link click
  const navLinks = navMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      if (mobileToggle) mobileToggle.classList.remove('active');
    });
  });

  // --- Double Diamond Interaction ---
  processSteps.forEach(step => {
    step.addEventListener('click', () => {
      // Set active node
      processSteps.forEach(s => s.classList.remove('active'));
      step.classList.add('active');

      // Update detail card with data
      const stepIndex = step.getAttribute('data-step');
      const data = processData[stepIndex];

      if (data) {
        detailTitle.textContent = data.title;
        detailBadge.textContent = data.badge;
        detailQuestion.textContent = data.question;

        // Populate lists
        detailActivities.innerHTML = '';
        data.activities.forEach(act => {
          const li = document.createElement('li');
          li.textContent = act;
          detailActivities.appendChild(li);
        });

        detailOutputs.innerHTML = '';
        data.outputs.forEach(out => {
          const li = document.createElement('li');
          li.textContent = out;
          detailOutputs.appendChild(li);
        });
      }
    });
  });

  // --- Render Portfolio Grid ---
  function renderPortfolio(filter = 'All') {
    if (!portfolioGrid) return;
    portfolioGrid.innerHTML = '';

    const filteredProjects = filter === 'All' 
      ? window.projectsData 
      : window.projectsData.filter(p => p.tags.includes(filter) || p.category === filter);

    filteredProjects.forEach(proj => {
      const card = document.createElement('article');
      card.className = 'portfolio-card';
      card.setAttribute('data-id', proj.id);

      // Render tags as badges
      const tagBadges = proj.tags.map(t => `<span class="tag-badge">${t}</span>`).join('');

      card.innerHTML = `
        <div class="purple-frame">
          <span class="purple-frame-label">${proj.title}</span>
          <span class="purple-frame-meta">[ ${proj.type} ]</span>
        </div>
        <div class="portfolio-card-info">
          <div class="portfolio-card-meta">
            <span class="portfolio-card-category">${proj.category}</span>
            <span class="portfolio-card-stage">${proj.stage}</span>
          </div>
          <h3 class="portfolio-card-title">${proj.title}</h3>
          <p class="portfolio-card-desc">${proj.summary}</p>
          <div class="portfolio-card-tags">
            ${tagBadges}
          </div>
        </div>
      `;

      card.addEventListener('click', () => openProjectModal(proj.id));
      portfolioGrid.appendChild(card);
    });
  }

  // --- Portfolio Filter Operations ---
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filterValue = btn.getAttribute('data-filter');
      renderPortfolio(filterValue);
    });
  });

  // --- Helper to create purple placeholder boxes ---
  function createPurplePlaceholder(label, caption) {
    const card = document.createElement('div');
    card.className = 'case-image-card';
    
    card.innerHTML = `
      <div class="purple-image-box">
        <span class="purple-image-title">${label}</span>
        <span class="purple-image-type">[ Purple Frame Placeholder ]</span>
      </div>
      <div class="image-caption-box">
        <p>${caption}</p>
      </div>
    `;
    return card;
  }

  // --- Open Project Detail Modal ---
  function openProjectModal(projectId) {
    const project = window.projectsData.find(p => p.id === projectId);
    if (!project) return;

    // Set text contents
    mCategory.textContent = project.category;
    mType.textContent = project.type;
    mTitle.textContent = project.title;
    mSummary.textContent = project.summary;
    
    metaPeriod.textContent = project.overview.period;
    metaScope.textContent = project.overview.scope;
    metaOutputs.textContent = project.overview.outputs;
    metaGoal.textContent = project.overview.goal;

    // Brief Section
    mBriefRequest.textContent = project.clientBrief.request;
    mBriefConstraints.textContent = project.clientBrief.constraints;
    mBriefInitial.textContent = project.clientBrief.initialGoal;

    // Discover Section
    mDiscoverDesc.textContent = project.discover.text;
    mDiscoverPlaceholders.innerHTML = '';
    project.discover.references.forEach(ref => {
      mDiscoverPlaceholders.appendChild(createPurplePlaceholder(ref.label, ref.caption));
    });

    // Define Section
    mDefineProblem.textContent = project.define.problem;
    mDefineConcept.textContent = project.define.concept;
    mDefineDirection.textContent = project.define.direction;
    
    // Define Keywords badges
    mDefineKeywords.innerHTML = '';
    project.define.keywords.forEach(kw => {
      const span = document.createElement('span');
      span.textContent = kw;
      mDefineKeywords.appendChild(span);
    });

    // Define Colors
    mDefinePalette.innerHTML = '';
    project.define.colorPalette.forEach(col => {
      // Expect format "Label (#HEX)"
      const parts = col.split('(');
      const label = parts[0].trim();
      const hex = parts[1] ? parts[1].replace(')', '').trim() : '#CCCCCC';
      
      const colNode = document.createElement('div');
      colNode.className = 'color-node';
      colNode.innerHTML = `
        <div class="color-dot" style="background-color: ${hex};"></div>
        <span class="color-hex">${label} (${hex})</span>
      `;
      mDefinePalette.appendChild(colNode);
    });

    // Develop Section
    mDevelopDesc.textContent = project.develop.text;
    mDevelopPlaceholders.innerHTML = '';
    project.develop.alternatives.forEach(alt => {
      mDevelopPlaceholders.appendChild(createPurplePlaceholder(alt.label, alt.caption));
    });

    // Deliver Section
    mDeliverDesc.textContent = project.deliver.text;
    mDeliverPlaceholders.innerHTML = '';
    project.deliver.deliverables.forEach(del => {
      mDeliverPlaceholders.appendChild(createPurplePlaceholder(del.label, del.caption));
    });

    // Final Output Section
    mFinalDesc.textContent = project.finalOutput.text;
    mFinalPlaceholders.innerHTML = '';
    project.finalOutput.outputs.forEach(out => {
      mFinalPlaceholders.appendChild(createPurplePlaceholder(out.label, out.caption));
    });

    // Reset Modal Tab states to 'Brief'
    mTabButtons.forEach(tab => tab.classList.remove('active'));
    document.getElementById('tab-btn-brief').classList.add('active');
    
    mCaseSections.forEach(sec => sec.classList.remove('active'));
    document.getElementById('case-sec-brief').classList.add('active');

    // Show modal & disable background body scroll
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Scroll modal top area
    document.querySelector('.modal-scroll-area').scrollTop = 0;
  }

  // --- Close Project Detail Modal ---
  function closeProjectModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Modal Tab Clicking Event
  mTabButtons.forEach(tab => {
    tab.addEventListener('click', () => {
      mTabButtons.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.getAttribute('data-target');
      mCaseSections.forEach(sec => {
        sec.classList.remove('active');
        if (sec.id === `case-sec-${target}`) {
          sec.classList.add('active');
        }
      });

      // Maintain scroll position just under the sticky nav tabs
      const scrollArea = document.querySelector('.modal-scroll-area');
      const tabWrapper = document.querySelector('.modal-timeline-nav-wrapper');
      
      // Calculate top scroll value to bring active section focus
      if (scrollArea && tabWrapper) {
        // Tab wrapper height + padding spacing
        scrollArea.scrollTop = tabWrapper.offsetTop - 20;
      }
    });
  });

  // Attach modal close events
  if (modalCloseX) modalCloseX.addEventListener('click', closeProjectModal);
  if (modalCloseBackdrop) modalCloseBackdrop.addEventListener('click', closeProjectModal);
  if (modalCloseFooter) modalCloseFooter.addEventListener('click', closeProjectModal);

  // Esc key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeProjectModal();
    }
  });

  // --- Initialize Page ---
  renderPortfolio('All');
});
