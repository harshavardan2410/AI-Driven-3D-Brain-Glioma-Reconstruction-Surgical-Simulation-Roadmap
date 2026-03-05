'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { flowchartNodes } from '@/lib/pipelineData';

interface FlowchartProps {
  className?: string;
  compact?: boolean;
}

export function Flowchart({ className = '', compact = false }: FlowchartProps) {
  const nodeVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: 'easeOut' as const
      }
    })
  };

  const arrowVariants = {
    hidden: { scaleY: 0, opacity: 0 },
    visible: (i: number) => ({
      scaleY: 1,
      opacity: 1,
      transition: {
        delay: i * 0.1 + 0.3,
        duration: 0.3,
        ease: 'easeOut' as const
      }
    })
  };

  return (
    <div 
      id="flowchart-export"
      className={`
        flowchart-container 
        ${compact ? 'gap-1 p-4' : 'gap-0 p-8'}
        ${className}
      `}
    >
      {/* Title */}
      <motion.h2
        className={`
          heading-gradient font-bold text-center mb-6
          ${compact ? 'text-xl' : 'text-3xl'}
        `}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Pipeline Flowchart
      </motion.h2>

      {/* Flowchart Nodes */}
      <div className="flex flex-col items-center">
        {flowchartNodes.map((node, index) => (
          <React.Fragment key={node.id}>
            {/* Node */}
            <motion.div
              className={`
                flowchart-node
                ${compact ? 'py-2 px-4 text-sm min-w-[150px]' : 'py-4 px-8 text-base min-w-[220px]'}
              `}
              custom={index}
              variants={nodeVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 30px rgba(0, 212, 255, 0.5)'
              }}
            >
              {node.label}
            </motion.div>

            {/* Arrow (not after last node) */}
            {index < flowchartNodes.length - 1 && (
              <motion.div
                className={`flowchart-arrow ${compact ? 'h-5' : 'h-8'}`}
                custom={index}
                variants={arrowVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                style={{ originY: 0 }}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Final Outcome */}
      <motion.div
        className={`
          mt-8 text-center
          ${compact ? 'max-w-sm' : 'max-w-md'}
        `}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <div className={`
          glass-card p-4 border-2 border-cyan-500/30
          ${compact ? 'text-sm' : 'text-base'}
        `}>
          <h3 className="text-cyan-400 font-semibold mb-2">Final Outcome</h3>
          <p className="text-gray-300 text-sm">
            Doctors are facilitated with faster, more accurate and consistent diagnosis.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Flowchart;
