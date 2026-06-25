import { create } from "zustand";

export const useStore = create((set) => ({
  user: { name: "", username: "", email: "", mobile: "" },
  categories: [],
  notes: localStorage.getItem("super_app_notes") || "",
  isRegistered: localStorage.getItem("super_app_registered") === "true",

  setUser: (userData) => {
    localStorage.setItem("super_app_registered", "true");
    set({ user: userData, isRegistered: true });
  },
  setCategories: (cats) => set({ categories: cats }),
  setNotes: (text) => {
    localStorage.setItem("super_app_notes", text);
    set({ notes: text });
  },
  resetStore: () => {
    localStorage.removeItem("super_app_registered");
    localStorage.removeItem("super_app_notes");
    set({
      user: { name: "", username: "", email: "", mobile: "" },
      categories: [],
      notes: "",
      isRegistered: false,
    });
  },
}));