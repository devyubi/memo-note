import { useEffect, useState } from 'react';
import { deleteMemos, getMemos, insertMemos, updateMemos } from './services/memoService';
import type { Memo, MemoInsert, MemoUpdate } from './types/memoType';

function App() {
  const [memos, setMemos] = useState<Memo[]>([]);
  const [newMemoText, setNewMemoText] = useState<string>('');
  const [editId, setEditId] = useState<number | null>(null);
  const [editMemoText, setEditMemoText] = useState<string>('');

  // 메모 목록 가져오기 (DB)
  const fetchMemos = async (): Promise<void> => {
    try {
      const result = await getMemos();
      if (result) {
        setMemos(result);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // 새 메모 추가 (DB)
  const handleAddMemo = async (): Promise<void> => {
    // memo 칼럼은 null 이면 안된다고 table 셋팅했다.
    if (!newMemoText.trim()) {
      alert('메모를 입력하세요.');
      return;
    }
    try {
      const newMemo: MemoInsert = { memo: newMemoText };
      const result = await insertMemos(newMemo);
      if (result) {
        // console.log(result);
        fetchMemos();
        setNewMemoText('');
      }
    } catch (error) {
      console.log(error);
    }
  };

  // 메모 수정 (db)
  const handleEditMemo = async (): Promise<void> => {
    if (!editMemoText.trim() || !editId) {
      alert('수정 메모를 입력하세요.');
      return;
    }
    try {
      const memo: MemoUpdate = { memo: editMemoText };
      await updateMemos(editId, memo);
      await fetchMemos();
      setEditId(null);
      setEditMemoText('');
    } catch (error) {
      console.log(error);
    }
  };

  // 메모 삭제
  const handleDeleteMemo = async (id: number): Promise<void> => {
    try {
      await deleteMemos(id);
      await fetchMemos();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchMemos();
  }, []);

  return (
    <div>
      <h1>웹 메모 테스트 서비스</h1>
      {/* 새 메모 추가 */}
      <div>
        <h2>새 메모 추가</h2>
        <input type="text" value={newMemoText} onChange={e => setNewMemoText(e.target.value)} />
        <button onClick={handleAddMemo}>추가</button>
      </div>
      {/* 전체 메모 목록 */}
      <div>
        <h2>메모 목록 : 총 {memos.length} 개</h2>
        <div>
          {memos.map(item =>
            editId === item.id ? (
              <div key={item.id}>
                <input
                  type="text"
                  value={editMemoText}
                  onChange={e => setEditMemoText(e.target.value)}
                />
                <button onClick={handleEditMemo}>확인</button>
                <button
                  onClick={() => {
                    setEditId(null);
                    setEditMemoText('');
                  }}
                >
                  취소
                </button>
              </div>
            ) : (
              <div key={item.id}>
                <span>{item.memo}</span>
                <button
                  onClick={() => {
                    setEditId(item.id);
                    setEditMemoText(item.memo);
                  }}
                >
                  수정
                </button>
                <button onClick={() => handleDeleteMemo(item.id)}>삭제</button>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
