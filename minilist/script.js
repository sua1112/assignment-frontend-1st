// ── 요소 선택 ──────────────────────────────────────────
const itemInput = document.querySelector('#itemInput');
const addButton = document.querySelector('#addButton');
const itemList = document.querySelector('#itemList');
const emptyState = document.querySelector('#emptyState');
const countBadge = document.querySelector('#countBadge');

// ── 카운터 업데이트 ─────────────────────────────────────
function updateCount() {
  const total = itemList.querySelectorAll('.list-item').length;
  countBadge.textContent = `${total}개`;
  emptyState.style.display = total === 0 ? 'block' : 'none';
}

// ── 리스트 아이템 생성 ───────────────────────────────────
function createListItem(text) {
  const li = document.createElement('li');
  li.className = 'list-item';

  // 아이콘
  const icon = document.createElement('span');
  icon.className = 'item-icon';
  icon.textContent = '○';

  // 텍스트
  const span = document.createElement('span');
  span.className = 'item-text';
  span.textContent = text;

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

// ── 항목 추가 ────────────────────────────────────────────
function addItem() {
  const text = itemInput.value.trim();
  if (!text) return;

  const li = createListItem(text);
  itemList.appendChild(li);

  // 입력창 초기화
  itemInput.value = '';
  itemInput.focus();

  updateCount();
}

// ── 이벤트: 추가 버튼 클릭 ──────────────────────────────
addButton.addEventListener('click', addItem);

// ── 이벤트: 엔터 키 ──────────────────────────────────────
itemInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') addItem();
});

// ── 이벤트 위임: 리스트 클릭 (상태 변경 & 삭제) ─────────
itemList.addEventListener('click', function (e) {
  const deleteBtn = e.target.closest('.delete-button');
  const li = e.target.closest('.list-item');

  if (!li) return;

  // 삭제 버튼 클릭
  if (deleteBtn) {
    li.classList.add('removing');
    li.addEventListener(
      'animationend',
      function () {
        li.remove();
        updateCount();
      },
      { once: true },
    );
    return;
  }

  // 항목 클릭 → 완료 토글
  const isDone = li.classList.toggle('done');
  const icon = li.querySelector('.item-icon');
  icon.textContent = isDone ? '●' : '○';
});

// ── 초기 상태 ────────────────────────────────────────────
updateCount();
