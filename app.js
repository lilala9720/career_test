// === 全局状态 ===
let currentMode = 'basic'; // 'basic' | 'full'
let currentQuestion = 0;
let totalQuestions = 12;
let scores = {};
let activeQuestions = [];

// === 页面切换 ===
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  window.scrollTo(0, 0);
}

function goHome() {
  showPage('page-home');
  resetQuiz();
}

// === 验证码 ===
let pendingMode = null;

function openCodeModal(mode) {
  pendingMode = mode;
  const modal = document.getElementById('code-modal');
  const input = document.getElementById('code-input');
  const error = document.getElementById('code-error');
  const title = document.getElementById('modal-title');
  const desc = document.getElementById('modal-desc');

  title.textContent = mode === 'basic' ? '快速版验证码' : '完整版验证码';
  desc.textContent = '付款后输入收到的验证码，即可开始诊断';
  input.value = '';
  input.classList.remove('error');
  error.textContent = '';
  modal.style.display = 'flex';
  setTimeout(() => input.focus(), 100);
}

function closeCodeModal() {
  document.getElementById('code-modal').style.display = 'none';
  pendingMode = null;
}

function submitCode() {
  const input = document.getElementById('code-input');
  const error = document.getElementById('code-error');
  const code = input.value.trim().toUpperCase();

  if (!code) {
    error.textContent = '请输入验证码';
    input.classList.add('error');
    return;
  }

  const validCodes = pendingMode === 'basic' ? CODES.basic : CODES.full;
  if (validCodes.map(c => c.toUpperCase()).includes(code)) {
    const mode = pendingMode;
    closeCodeModal();
    startQuiz(mode);
  } else {
    error.textContent = '验证码无效，请检查后重试';
    input.classList.add('error');
    input.value = '';
    setTimeout(() => input.focus(), 100);
  }
}

// 回车提交
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && document.getElementById('code-modal').style.display === 'flex') {
    submitCode();
  }
});

// === 开始答题 ===
function startQuiz(mode) {
  currentMode = mode;
  currentQuestion = 0;

  if (mode === 'basic') {
    activeQuestions = QUESTIONS.slice(0, 12);
    totalQuestions = 12;
  } else {
    activeQuestions = QUESTIONS.slice(0, 36);
    totalQuestions = 36;
  }

  // 重置分数
  scores = {};
  TYPE_IDS.forEach(id => scores[id] = 0);

  showPage('page-quiz');
  renderQuestion();
}

// === 渲染题目 ===
function renderQuestion() {
  const q = activeQuestions[currentQuestion];
  document.getElementById('question-number').textContent = `Q${currentQuestion + 1}`;
  document.getElementById('question-text').textContent = q.text;

  const container = document.getElementById('options-container');
  container.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt.text;
    btn.onclick = () => selectOption(i);
    container.appendChild(btn);
  });

  // 更新进度
  const progress = ((currentQuestion) / totalQuestions) * 100;
  document.getElementById('progress-fill').style.width = progress + '%';
  document.getElementById('progress-text').textContent = `${currentQuestion + 1}/${totalQuestions}`;

  // 动画
  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  card.offsetHeight; // 触发回流
  card.style.animation = 'fadeInUp 0.3s ease';
}

// === 选择答案 ===
function selectOption(index) {
  const q = activeQuestions[currentQuestion];
  const opt = q.options[index];

  // 高亮选中
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === index);
  });

  // 计分
  for (const [typeId, score] of Object.entries(opt.scores)) {
    scores[typeId] = (scores[typeId] || 0) + score;
  }

  // 延迟跳下一题
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion >= totalQuestions) {
      showLoading();
    } else {
      renderQuestion();
    }
  }, 400);
}

// === 加载动画 ===
function showLoading() {
  showPage('page-loading');
  setTimeout(() => {
    calculateResult();
  }, 2500);
}

// === 计算结果 ===
function calculateResult() {
  // 排序找出主导和次要类型
  const sorted = TYPE_IDS
    .map(id => ({ id, score: scores[id] || 0 }))
    .sort((a, b) => b.score - a.score);

  const primaryType = sorted[0];
  const secondaryType = sorted[1];

  // 计算9个维度得分（雷达图用）
  const dimScores = getDimensionScores(scores);

  renderResult(primaryType, secondaryType, sorted, dimScores);
}

// === 渲染结果 ===
function renderResult(primary, secondary, allScores, dimScores) {
  const data = TYPES[primary.id];

  // 主标题
  document.getElementById('result-type').textContent = data.name;
  document.getElementById('result-quote').textContent = `"${data.quote}"`;

  // 分享卡片
  document.getElementById('share-card-type').textContent = data.name;
  document.getElementById('share-card-quote').textContent = `"${data.quote}"`;

  // 成因分析
  document.getElementById('cause-content').textContent = data.cause;

  // 名人对标
  const celebCount = currentMode === 'basic' ? 1 : 5;
  const celebList = document.getElementById('celeb-list');
  celebList.innerHTML = '';
  data.celebs.slice(0, celebCount).forEach(celeb => {
    const div = document.createElement('div');
    div.className = 'celeb-item';
    div.innerHTML = `
      <p class="celeb-name">${celeb.name}</p>
      <p class="celeb-desc">${celeb.desc}</p>
    `;
    celebList.appendChild(div);
  });

  // 完整版额外内容
  if (currentMode === 'full') {
    // 雷达图（用维度而不是类型）
    document.getElementById('radar-section').style.display = 'block';
    renderRadar(dimScores);

    // 次要卡点
    const secData = TYPES[secondary.id];
    document.getElementById('secondary-section').style.display = 'block';
    document.getElementById('secondary-type').textContent = secData.name;
    document.getElementById('secondary-desc').textContent = secData.quote;

    // 行动方案
    document.getElementById('action-section').style.display = 'block';
    const actionList = document.getElementById('action-list');
    actionList.innerHTML = '';
    data.actions.forEach((action, i) => {
      const div = document.createElement('div');
      div.className = 'action-item';
      div.innerHTML = `
        <div class="action-step">${i + 1}</div>
        <p class="action-title">${action.title}</p>
        <p class="action-desc">${action.desc}</p>
      `;
      actionList.appendChild(div);
    });
  } else {
    document.getElementById('radar-section').style.display = 'none';
    document.getElementById('secondary-section').style.display = 'none';
    document.getElementById('action-section').style.display = 'none';
  }

  showPage('page-result');
}

// === 雷达图（9个底层维度）===
function renderRadar(dimScores) {
  const ctx = document.getElementById('radar-chart').getContext('2d');

  // 销毁已有图表
  if (window.radarChart) {
    window.radarChart.destroy();
  }

  // 全部9个维度都显示
  const maxScore = Math.max(...dimScores.map(s => s.score), 1);

  window.radarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: dimScores.map(s => s.name),
      datasets: [{
        data: dimScores.map(s => s.score),
        backgroundColor: 'rgba(108, 92, 231, 0.15)',
        borderColor: '#6C5CE7',
        borderWidth: 2,
        pointBackgroundColor: '#6C5CE7',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        r: {
          beginAtZero: true,
          max: maxScore + 2,
          ticks: {
            display: false,
            stepSize: 2
          },
          grid: {
            color: 'rgba(108, 92, 231, 0.1)'
          },
          angleLines: {
            color: 'rgba(108, 92, 231, 0.1)'
          },
          pointLabels: {
            font: {
              size: 11,
              family: '-apple-system, "PingFang SC", "Microsoft YaHei", sans-serif'
            },
            color: '#636E72'
          }
        }
      }
    }
  });
}

// === 保存卡片 ===
function saveCard() {
  const card = document.getElementById('share-card');

  // 简单方案：提示用户截图
  alert('长按截图保存卡片，分享到小红书或朋友圈');

  // 未来可接入 html2canvas：
  // html2canvas(card).then(canvas => {
  //   const link = document.createElement('a');
  //   link.download = '我的职业卡点.png';
  //   link.href = canvas.toDataURL();
  //   link.click();
  // });
}

// === 重置 ===
function resetQuiz() {
  currentQuestion = 0;
  scores = {};
  TYPE_IDS.forEach(id => scores[id] = 0);
}
