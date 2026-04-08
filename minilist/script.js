// ── 요소 선택 ──────────────────────────────────────────
const itemInput = document.querySelector('#itemInput');
const addButton = document.querySelector('#addButton');
const itemList = document.querySelector('#itemList');
const emptyState = document.querySelector('#emptyState');
const countBadge = document.querySelector('#countBadge');
const filterButtons = document.querySelectorAll('.filter-btn');

// ── 데이터 배열로 관리 ──────────────────────────────────
let items = [];
let currentFilter = 'all';

// ── 입력값 가져오기 ─────────────────────────────────────
function getInputValue() {
  return itemInput.value.trim();
}

// ── 지연 렌더링 Promise ─────────────────────────────────
function delayRender(ms = 400) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

// ── 카운터 업데이트 ─────────────────────────────────────
function updateCount() {
  const total = items.length;
  countBadge.textContent = `${total}개`;
  emptyState.style.display = total === 0 ? 'block' : 'none';
}

// ── 필터링된 아이템 반환 ────────────────────────────────
function filterItems(filter) {
  if (filter === 'done') {
    return items.filter((item) => item.done);
  }
  if (filter === 'undone') {
    return items.filter((item) => !item.done);
  }
  return items; // 'all'
}

// ── 리스트 DOM 렌더링 ────────────────────────────────────
function renderList() {
  const filtered = filterItems(currentFilter);

  // 기존 항목 모두 제거
  while (itemList.firstChild) {
    itemList.removeChild(itemList.firstChild);
  }

  filtered.forEach((item) => {
    const li = createListItem(item);
    itemList.appendChild(li);
  });

  updateCount();
}

// ── 리스트 아이템 DOM 생성 ──────────────────────────────
function createListItem(item) {
  const li = document.createElement('li');
  li.className = 'list-item' + (item.done ? ' done' : '');
  li.dataset.id = item.id;

  // 아이콘
  const icon = document.createElement('span');
  icon.className = 'item-icon';
  icon.textContent = item.done ? '●' : '○';

  // 텍스트
  const span = document.createElement('span');
  span.className = 'item-text';
  span.textContent = item.text;

  // 삭제 버튼
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-button';
  deleteBtn.textContent = '✕';
  deleteBtn.title = '삭제';

  li.appendChild(icon);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
}

// ── 항목 추가 (Promise 지연 렌더링) ─────────────────────
async function addItem() {
  const text = getInputValue();
  if (!text) return;

  // 버튼 비활성화 (중복 클릭 방지)
  addButton.disabled = true;
  addButton.textContent = '…';

  // 입력창 초기화
  itemInput.value = '';
  itemInput.focus();

  // Promise를 활용한 지연 후 렌더링
  await delayRender(400);

  const newItem = {
    id: Date.now(),
    text,
    done: false,
  };

  items.push(newItem);
  renderList();

  // 버튼 복구
  addButton.disabled = false;
  addButton.textContent = '＋';
}

// ── 이벤트 위임: 리스트 클릭 (완료 토글 & 삭제) ─────────
function handleListClick(e) {
  const deleteBtn = e.target.closest('.delete-button');
  const li = e.target.closest('.list-item');

  if (!li) return;

  const id = Number(li.dataset.id);

  // 삭제 버튼 클릭
  if (deleteBtn) {
    li.classList.add('removing');
    li.addEventListener(
      'animationend',
      function () {
        items = items.filter((item) => item.id !== id);
        renderList();
      },
      { once: true },
    );
    return;
  }

  // 항목 클릭 → 완료 토글
  const target = items.find((item) => item.id === id);
  if (target) {
    target.done = !target.done;
    renderList();
  }
}

// ── 이벤트 위임: 필터 버튼 클릭 ────────────────────────
function handleFilterClick(e) {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;

  currentFilter = btn.dataset.filter;

  filterButtons.forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');

  renderList();
}

// ── 이벤트 등록 ─────────────────────────────────────────
addButton.addEventListener('click', addItem);

itemInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') addItem();
});

itemList.addEventListener('click', handleListClick);

document
  .querySelector('.filter-area')
  .addEventListener('click', handleFilterClick);

// ── 초기 상태 ────────────────────────────────────────────
renderList();
