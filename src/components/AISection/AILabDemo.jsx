import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, CheckCircle2, Sparkles, Terminal } from 'lucide-react';

const presets = [
  {
    id: 'search',
    title: 'Enterprise Knowledge Search',
    badge: '12.8M Documents',
    query: 'Analyze why customer churn in EMEA legacy accounts increased during Q3.',
    steps: [
      { name: '1. Semantic Query Processing', status: 'done', detail: 'Searched 12.8M unstructured documents across sales logs & support records' },
      { name: '2. Precision Context Retrieval', status: 'done', detail: 'Matched top 6 verifiable record chunks in 38ms (99.2% relevance)' },
      { name: '3. Citation Attribution & Guardrails', status: 'done', detail: 'Verified 0 hallucinations · Checked claims against internal audit files' },
      { name: '4. Executive Synthesis', status: 'done', detail: 'Generated concise, verified analysis for executive leadership' }
    ],
    output: 'EMEA Q3 churn was concentrated in 4 legacy enterprise accounts transitioning to new cloud tiers. Net new enterprise expansion still drove overall regional revenue +14.2% above target. [Citations: Sales_Q3_Review.pdf, EMEA_Ops_Log.docx]'
  },
  {
    id: 'document',
    title: 'Automated Invoice & Document AI',
    badge: '99.4% Extraction Precision',
    query: 'Process unstructured supplier invoice #84920 with 24 itemized line items.',
    steps: [
      { name: '1. Spatial Layout Analysis', status: 'done', detail: 'Identified tables, tax declarations, and multi-currency line entries' },
      { name: '2. Arithmetic Cross-Validation', status: 'done', detail: 'Summed calculated items against declared subtotal (100% match)' },
      { name: '3. Anomaly & Duplicate Detection', status: 'done', detail: 'Zero duplicate entries detected · Vendor tax ID verified' },
      { name: '4. ERP Accounting Dispatch', status: 'done', detail: 'Pushed clean structured payload straight to accounting ledger in 1.2s' }
    ],
    output: 'Invoice #84920 verified and processed in 1.2 seconds. Extracted $184,230.00 declared value across 24 line items. Successfully synced with accounting system.'
  },
  {
    id: 'workflow',
    title: 'Operations Workflow Automation',
    badge: 'Autonomous Pipeline',
    query: 'Audit warehouse stock anomaly, check supplier price lists, and prepare restock order.',
    steps: [
      { name: '1. Inventory Discrepancy Flag', status: 'done', detail: 'Identified 4 SKU items below safety threshold' },
      { name: '2. Vendor Catalog Query', status: 'done', detail: 'Compared current unit pricing across 3 approved supplier APIs' },
      { name: '3. Purchase Draft Generation', status: 'done', detail: 'Selected lowest-cost vendor ($12,400 savings) and generated PO draft' },
      { name: '4. Human Approval Handshake', status: 'done', detail: 'Sent 1-click confirmation alert to operations director' }
    ],
    output: 'Automated audit complete. Purchase order draft #PO-9021 created with optimal vendor pricing ($12,400 saved). Awaiting 1-click director confirmation.'
  }
];

export default function AILabDemo() {
  const [selectedPreset, setSelectedPreset] = useState(presets[0]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(presets[0].steps.length);
  const [displayedOutput, setDisplayedOutput] = useState(presets[0].output);

  const runSimulation = (preset) => {
    setIsExecuting(true);
    setActiveStepIndex(0);
    setDisplayedOutput('');

    preset.steps.forEach((_, idx) => {
      setTimeout(() => {
        setActiveStepIndex(idx + 1);
        if (idx === preset.steps.length - 1) {
          setIsExecuting(false);
          setDisplayedOutput(preset.output);
        }
      }, (idx + 1) * 320);
    });
  };

  const handleSelect = (preset) => {
    setSelectedPreset(preset);
    runSimulation(preset);
  };

  return (
    <div className="ai-lab-terminal-card glass-panel">
      {/* Title Bar */}
      <div className="terminal-header-bar">
        <div className="terminal-window-dots">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <div className="terminal-title font-mono">
          <Terminal size={13} />
          <span>BUSINESS_AI_SIMULATOR // v2.6</span>
        </div>
        <div className="terminal-status-chip font-mono">
          <span className="chip-dot" />
          <span>SYSTEM READY</span>
        </div>
      </div>

      {/* Preset Selector Tabs */}
      <div className="terminal-preset-tabs">
        {presets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => handleSelect(preset)}
            className={`preset-tab-btn font-mono ${
              selectedPreset.id === preset.id ? 'is-active' : ''
            }`}
            data-cursor="SCENARIO"
          >
            <span className="tab-name font-sans">{preset.title}</span>
            <span className="tab-badge">{preset.badge}</span>
          </button>
        ))}
      </div>

      {/* Interactive Execution Window */}
      <div className="terminal-body">
        
        {/* Input Query Display */}
        <div className="terminal-query-box">
          <div className="query-label font-mono">
            <Sparkles size={13} className="sparkle-icon" />
            <span>BUSINESS OBJECTIVE / INPUT:</span>
          </div>
          <div className="query-text font-sans">
            "{selectedPreset.query}"
          </div>
        </div>

        {/* Execution Pipeline Steps */}
        <div className="terminal-pipeline-steps">
          <div className="pipeline-header font-mono">
            <span>AUTOMATED EXECUTION PIPELINE:</span>
            <button
              onClick={() => runSimulation(selectedPreset)}
              disabled={isExecuting}
              className="replay-btn font-mono"
              data-cursor="RUN"
            >
              <RotateCcw size={12} className={isExecuting ? 'spin-icon' : ''} />
              <span>{isExecuting ? 'PROCESSING...' : 'TEST SCENARIO AGAIN'}</span>
            </button>
          </div>

          <div className="pipeline-list">
            {selectedPreset.steps.map((step, idx) => {
              const isCompleted = idx < activeStepIndex;
              const isCurrent = idx === activeStepIndex && isExecuting;

              return (
                <motion.div
                  key={idx}
                  className={`pipeline-item font-mono ${isCompleted ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}`}
                  initial={{ opacity: 0.5 }}
                  animate={{ opacity: isCompleted || isCurrent ? 1 : 0.4 }}
                >
                  <div className="pipeline-item-left">
                    <span className={`step-status-icon ${isCompleted ? 'done' : isCurrent ? 'running' : 'pending'}`}>
                      {isCompleted ? '✓' : isCurrent ? '▶' : '○'}
                    </span>
                    <span className="step-name font-sans">{step.name}</span>
                  </div>
                  <span className="step-detail font-sans">{step.detail}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Output Result */}
        <div className="terminal-output-box">
          <div className="output-header font-mono">
            <CheckCircle2 size={14} className="output-icon" />
            <span>DELIVERED BUSINESS OUTCOME:</span>
          </div>
          <div className="output-content font-sans">
            {displayedOutput ? (
              <p>{displayedOutput}</p>
            ) : (
              <span className="generating-pulse font-mono">EXECUTING AUTOMATED PIPELINE...</span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
