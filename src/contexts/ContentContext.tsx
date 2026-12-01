import { createContext, useContext, ReactNode } from "react";
import { defaultContent, SiteContent } from "@/data/defaultContent";

// Le contenu du site est défini directement dans src/data/defaultContent.ts.
// Pour modifier un texte : éditer ce fichier, puis pousser sur main.
interface ContentContextValue {
  content: SiteContent;
}

const ContentContext = createContext<ContentContextValue>({ content: defaultContent });

export const useContent = () => useContext(ContentContext);

export const ContentProvider = ({ children }: { children: ReactNode }) => (
  <ContentContext.Provider value={{ content: defaultContent }}>{children}</ContentContext.Provider>
);
