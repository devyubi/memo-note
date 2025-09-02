import { supabase } from '../lib/supabase';
import type { Memo, MemoInsert, MemoUpdate } from '../types/memoType';

export const getMemos = async (): Promise<Memo[]> => {
  const { data, error } = await supabase
    .from('memos')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) {
    throw new Error(`getMemos 오류 : ${error.message}`);
  }
  return data || [];
};

export const insertMemos = async (newMemo: MemoInsert): Promise<Memo[] | null> => {
  try {
    const { data, error } = await supabase
      .from('memos')
      .insert([{ ...newMemo }])
      .select('*');

    if (error) {
      throw new Error(`insertMemos 오류 : ${error.message}`);
    }
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
export const updateMemos = async (id: number, editMemo: MemoUpdate): Promise<Memo[] | null> => {
  try {
    const { data, error } = await supabase
      .from('memos')
      .update({ ...editMemo })
      .eq('id', id)
      .select();
    if (error) {
      throw new Error(`updateMemos 오류 : ${error.message}`);
    }
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
export const deleteMemos = async (id: number): Promise<void> => {
  try {
    const { error } = await supabase.from('memos').delete().eq('id', id);
    if (error) {
      throw new Error(`deleteMemos 오류 : ${error.message}`);
    }
  } catch (error) {
    console.log(error);
  }
};
