import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Map } from 'lucide-react';
import { knowledgeGraphs } from '../data/knowledgeGraphs';
import { useStore } from '../store/useStore';
import { KnowledgeGraph } from '../components/KnowledgeGraph';
import { NodeDetailPanel } from '../components/NodeDetailPanel';
import { Button } from '../components/ui/Button';

export const AtlasExplorerPage: React.FC = () => {
  const { techId } = useParams<{ techId: string }>();
  const navigate = useNavigate();
  const { setCurrentTechnology } = useStore();

  const graph = techId ? knowledgeGraphs[techId] : null;

  useEffect(() => {
    if (techId) {
      setCurrentTechnology(techId);
    }
  }, [techId, setCurrentTechnology]);

  if (!graph) {
    return (
      <div className="min-h-screen animated-bg flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Technology Not Found
          </h1>
          <p className="text-gray-400 mb-8">
            The technology you're looking for doesn't exist in our atlas yet.
          </p>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen animated-bg">
      {/* Header */}
      <header className="border-b border-white/10 bg-dark-900/50 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                icon={<ArrowLeft className="w-4 h-4" />}
                onClick={() => navigate('/')}
              >
                Back
              </Button>
              <div className="flex items-center gap-3">
                <Map className="w-6 h-6 text-primary-400" />
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    {graph.name}
                  </h1>
                  <p className="text-sm text-gray-400">
                    {graph.description}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate(`/roadmap/${techId}`)}
              >
                View Roadmap
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate('/dashboard')}
              >
                Dashboard
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Graph Container */}
      <main className="relative">
        <div className="h-[calc(100vh-80px)] p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="h-full"
          >
            <KnowledgeGraph graph={graph} />
          </motion.div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-8 left-8 glass rounded-xl p-4 max-w-xs">
          <h3 className="text-sm font-semibold text-white mb-3">Legend</h3>
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-[#0ea5e9]" />
              <span className="text-gray-300">Prerequisite</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-[#a855f7]" />
              <span className="text-gray-300">Core Technology</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-[#06b6d4]" />
              <span className="text-gray-300">Related Tool</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-[#ec4899]" />
              <span className="text-gray-300">Advanced Topic</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-[#64748b]" />
              <span className="text-gray-300">Alternative</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded border-2 border-green-400" />
              <span className="text-gray-300">Beginner</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded border-2 border-amber-400" />
              <span className="text-gray-300">Intermediate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded border-2 border-red-400" />
              <span className="text-gray-300">Advanced</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded border-2 border-violet-400" />
              <span className="text-gray-300">Expert</span>
            </div>
          </div>
        </div>

        {/* Node Detail Panel */}
        <NodeDetailPanel />
      </main>
    </div>
  );
};


