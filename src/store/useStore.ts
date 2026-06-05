import { create } from 'zustand';
import { TechNode, knowledgeGraphs } from '../data/knowledgeGraphs';

interface UserProgress {
  completedTopics: Set<string>;
  inProgressTopics: Set<string>;
  exploredGraphs: string[];
}

interface AppState {
  // Current search and selection
  currentTechnology: string | null;
  selectedNode: TechNode | null;
  searchQuery: string;
  
  // User progress
  userProgress: UserProgress;
  
  // UI state
  isSidePanelOpen: boolean;
  
  // Actions
  setCurrentTechnology: (tech: string | null) => void;
  setSelectedNode: (node: TechNode | null) => void;
  setSearchQuery: (query: string) => void;
  toggleSidePanel: () => void;
  setSidePanelOpen: (open: boolean) => void;
  
  // Progress actions
  markTopicCompleted: (topicId: string) => void;
  markTopicInProgress: (topicId: string) => void;
  addExploredGraph: (graphId: string) => void;
  getCompletionPercentage: (graphId: string) => number;
}

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  currentTechnology: null,
  selectedNode: null,
  searchQuery: '',
  userProgress: {
    completedTopics: new Set(),
    inProgressTopics: new Set(),
    exploredGraphs: [],
  },
  isSidePanelOpen: false,
  
  // Actions
  setCurrentTechnology: (tech) => {
    set({ currentTechnology: tech });
    if (tech) {
      const state = get();
      if (!state.userProgress.exploredGraphs.includes(tech)) {
        get().addExploredGraph(tech);
      }
    }
  },
  
  setSelectedNode: (node) => {
    set({ selectedNode: node, isSidePanelOpen: !!node });
  },
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  toggleSidePanel: () => set((state) => ({ isSidePanelOpen: !state.isSidePanelOpen })),
  
  setSidePanelOpen: (open) => set({ isSidePanelOpen: open }),
  
  markTopicCompleted: (topicId) => {
    set((state) => {
      const newCompleted = new Set(state.userProgress.completedTopics);
      const newInProgress = new Set(state.userProgress.inProgressTopics);
      newCompleted.add(topicId);
      newInProgress.delete(topicId);
      
      return {
        userProgress: {
          ...state.userProgress,
          completedTopics: newCompleted,
          inProgressTopics: newInProgress,
        },
      };
    });
  },
  
  markTopicInProgress: (topicId) => {
    set((state) => {
      const newInProgress = new Set(state.userProgress.inProgressTopics);
      newInProgress.add(topicId);
      
      return {
        userProgress: {
          ...state.userProgress,
          inProgressTopics: newInProgress,
        },
      };
    });
  },
  
  addExploredGraph: (graphId) => {
    set((state) => {
      if (!state.userProgress.exploredGraphs.includes(graphId)) {
        return {
          userProgress: {
            ...state.userProgress,
            exploredGraphs: [...state.userProgress.exploredGraphs, graphId],
          },
        };
      }
      return state;
    });
  },
  
  getCompletionPercentage: (graphId) => {
    const state = get();
    const graph = knowledgeGraphs[graphId];
    if (!graph) return 0;
    
    const totalNodes = graph.nodes.length;
    const completedNodes = graph.nodes.filter((node: TechNode) =>
      state.userProgress.completedTopics.has(node.id)
    ).length;
    
    return Math.round((completedNodes / totalNodes) * 100);
  },
}));


