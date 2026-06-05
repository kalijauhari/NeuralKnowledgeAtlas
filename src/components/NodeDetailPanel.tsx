import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Circle, TrendingUp, Zap, BookOpen } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

const difficultyColors = {
  beginner: 'text-green-400',
  intermediate: 'text-amber-400',
  advanced: 'text-red-400',
  expert: 'text-violet-400',
};

const difficultyLabels = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  expert: 'Expert',
};

export const NodeDetailPanel: React.FC = () => {
  const { selectedNode, isSidePanelOpen, setSidePanelOpen, markTopicCompleted, markTopicInProgress, userProgress } = useStore();

  if (!selectedNode) return null;

  const isCompleted = userProgress.completedTopics.has(selectedNode.id);
  const isInProgress = userProgress.inProgressTopics.has(selectedNode.id);

  return (
    <AnimatePresence>
      {isSidePanelOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidePanelOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full lg:w-[500px] bg-dark-800 border-l border-white/10 z-50 overflow-y-auto"
          >
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {selectedNode.label}
                  </h2>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-medium ${difficultyColors[selectedNode.difficulty]}`}>
                      {difficultyLabels[selectedNode.difficulty]}
                    </span>
                    <span className="text-sm text-gray-400 capitalize">
                      {selectedNode.category}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSidePanelOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </div>

              {/* Progress Actions */}
              <div className="flex gap-3">
                {!isCompleted && (
                  <Button
                    variant={isInProgress ? 'secondary' : 'outline'}
                    size="sm"
                    icon={<Circle className="w-4 h-4" />}
                    onClick={() => markTopicInProgress(selectedNode.id)}
                  >
                    {isInProgress ? 'In Progress' : 'Start Learning'}
                  </Button>
                )}
                <Button
                  variant={isCompleted ? 'primary' : 'ghost'}
                  size="sm"
                  icon={<CheckCircle className="w-4 h-4" />}
                  onClick={() => markTopicCompleted(selectedNode.id)}
                >
                  {isCompleted ? 'Completed' : 'Mark Complete'}
                </Button>
              </div>

              {/* Description */}
              <Card>
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary-400" />
                  Description
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {selectedNode.description}
                </p>
              </Card>

              {/* Why It Matters */}
              <Card>
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-accent-cyan" />
                  Why It Matters
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {selectedNode.whyItMatters}
                </p>
              </Card>

              {/* Prerequisites */}
              {selectedNode.prerequisites.length > 0 && (
                <Card>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Prerequisites
                  </h3>
                  <div className="space-y-2">
                    {selectedNode.prerequisites.map((prereq) => (
                      <div
                        key={prereq}
                        className="flex items-center gap-2 text-gray-300 capitalize"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary-500" />
                        {prereq.replace('-', ' ')}
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Related Tools */}
              {selectedNode.relatedTools.length > 0 && (
                <Card>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Related Tools
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedNode.relatedTools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 glass rounded-full text-sm text-primary-400 border border-primary-500/30"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </Card>
              )}

              {/* Next Topics */}
              {selectedNode.nextTopics.length > 0 && (
                <Card>
                  <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-accent-purple" />
                    Recommended Next Topics
                  </h3>
                  <div className="space-y-2">
                    {selectedNode.nextTopics.map((topic) => (
                      <div
                        key={topic}
                        className="flex items-center gap-2 text-gray-300 capitalize"
                      >
                        <div className="w-2 h-2 rounded-full bg-accent-purple" />
                        {topic.replace('-', ' ')}
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};


