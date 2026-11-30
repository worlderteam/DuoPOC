import { create } from 'zustand';

type DraftState = {
  replies: Record<string, string>;
  setReply: (messageId: string, text: string) => void;
  clearReply: (messageId: string) => void;
};

export const useDraftStore = create<DraftState>(set => ({
  replies: {},
  setReply: (messageId, text) =>
    set(state => ({ replies: { ...state.replies, [messageId]: text } })),
  clearReply: messageId =>
    set(state => {
      const replies = { ...state.replies };
      delete replies[messageId];
      return { replies };
    }),
}));
