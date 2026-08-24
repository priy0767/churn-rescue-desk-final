import { useState } from 'react';

const PRESET_SCENARIOS = [
  { name: "Acme Corp (High Risk / Human Gate)", account_name: "Acme Corporation", usage_drop_pct: 75, support_tone: "Angry", billing_status: "Missed Payment" },
  { name: "Globex Software (Low Risk / Auto-Approved)", account_name: "Globex Software", usage_drop_pct: 12, support_tone: "Neutral", billing_status: "Active" }
];

export default function App() {
  const [form, setForm] = useState(PRESET_SCENARIOS[0]);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState('');
  const [stepTrace, setStepTrace] = useState([]);

  const simulatePipeline = async () => {
    setLoading(true);
    setPlan('');
    setStepTrace([]);
    
    setStepTrace(prev => [...prev, "⚡ Webhook Triggered: Ingesting customer telemetry..."]);
    await new Promise(r => setTimeout(r, 600));
    
    const riskScore = Math.min(100, Math.round(form.usage_drop_pct * 0.9 + (form.support_tone === 'Angry' ? 30 : form.support_tone === 'Frustrated' ? 20 : 5) + (form.billing_status === 'Missed Payment' ? 25 : 0)));
    
    setStepTrace(prev => [...prev, `🔍 Analyzer Agent: Calculated Churn Risk Score = ${riskScore}/100`]);
    await new Promise(r => setTimeout(r, 700));

    const discountProposed = riskScore > 70 ? 20 : riskScore > 40 ? 10 : 0;
    setStepTrace(prev => [...prev, `🎯 Action Agent: Selected Playbook 'Rapid-Rescue-V2', Proposed Discount: ${discountProposed}%`]);
    await new Promise(r => setTimeout(r, 700));

    const needsApproval = discountProposed > 15 || riskScore > 75;
    setStepTrace(prev => [...prev, needsApproval ? "🚨 Supervisor: Threshold exceeded! Escalating to HUMAN GATE for approval." : "✅ Supervisor: Within auto-approval thresholds. Actions authorized."]);
    await new Promise(r => setTimeout(r, 500));

    const simulatedOutput = `=====================================================
CHURN RESCUE DESK - EXECUTION REPORT
=====================================================
Account: ${form.account_name}
Risk Classification: ${riskScore >= 75 ? 'CRITICAL RISK' : riskScore >= 40 ? 'MODERATE RISK' : 'LOW RISK'} (Score: ${riskScore}/100)

[1. ROOT CAUSE ANALYSIS]
- Usage drop: ${form.usage_drop_pct}% over the last 30 days.
- Support Sentiment: ${form.support_tone} sentiment detected across recent tickets.
- Payment Health: ${form.billing_status}.

[2. SELECTED RETENTION PLAYBOOK]
- Playbook: ${riskScore > 70 ? 'Emergency Executive Outreach + Concession' : 'CSM Value Alignment Check-in'}
- Proposed Concession: ${discountProposed}% renewal discount.
- Assigned CSM Task: "Schedule emergency health call with primary stakeholder within 24 hours."

[3. DRAFTED OUTREACH EMAIL]
Subject: Realigning on your success with our platform - ${form.account_name}
Hi Team,

I noticed a recent slowdown in product activity and wanted to personally check in. We have identified the recent blockers with our support team and would love to schedule 15 minutes to review your workflow.

${discountProposed > 0 ? `To help support your team during this transition, we are also prepared to apply a ${discountProposed}% credit toward your next renewal cycle.\n` : ''}
Best regards,
Customer Success Operations

[4. GOVERNANCE & SAFETY GATE]
- Discount Limit: 15% Max Auto-Approve
- Proposed Discount: ${discountProposed}%
- Human Approval Required: ${needsApproval ? 'TRUE (Awaiting CSM sign-off)' : 'FALSE (Auto-approved)'}
=====================================================`;

    setPlan(simulatedOutput);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-12 flex flex-col items-center">
      <div className="max-w-5xl w-full">
        <header className="mb-8 text-center border-b border-slate-800 pb-6">
          <div className="inline-block bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs px-3 py-1 rounded-full mb-3 uppercase tracking-wider font-semibold">
            RocketRide Buildathon Project #3
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white">Churn Rescue Desk 🛟</h1>
          <p className="text-slate-400 mt-2">Autonomous Multi-Agent Retention Pipeline with Human-in-the-Loop Safety Gates</p>
        </header>

        <div className="mb-6 flex flex-wrap gap-3 items-center justify-center">
          <span className="text-sm text-slate-400">Try Preset Scenarios:</span>
          {PRESET_SCENARIOS.map((scenario, idx) => (
            <button key={idx} type="button" onClick={() => setForm(scenario)} className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-md border border-slate-700 transition">
              {scenario.name}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/60 shadow-xl space-y-4">
            <h2 className="font-semibold text-lg text-white border-b border-slate-700 pb-2">Telemetry Ingestion</h2>
            
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Account Name</label>
              <input type="text" className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white" value={form.account_name} onChange={(e) => setForm({ ...form, account_name: e.target.value })} />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Usage Drop Rate (%)</label>
              <input type="number" className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white" value={form.usage_drop_pct} onChange={(e) => setForm({ ...form, usage_drop_pct: parseInt(e.target.value, 10) || 0 })} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Support Sentiment</label>
                <select className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white" value={form.support_tone} onChange={(e) => setForm({ ...form, support_tone: e.target.value })}>
                  <option value="Neutral">Neutral</option>
                  <option value="Frustrated">Frustrated</option>
                  <option value="Angry">Angry</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">Billing Status</label>
                <select className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white" value={form.billing_status} onChange={(e) => setForm({ ...form, billing_status: e.target.value })}>
                  <option value="Active">Active</option>
                  <option value="Missed Payment">Missed Payment</option>
                </select>
              </div>
            </div>

            <button onClick={simulatePipeline} disabled={loading} className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold shadow-lg transition mt-4">
              {loading ? 'Orchestrating Agents...' : 'Run Pipeline'}
            </button>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <h2 className="font-semibold text-lg text-blue-400 border-b border-slate-800 pb-2 mb-4">Pipeline Execution Trace</h2>
              {stepTrace.length > 0 && (
                <div className="mb-4 space-y-2 font-mono text-xs text-slate-300 bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                  {stepTrace.map((step, idx) => <div key={idx}>{step}</div>)}
                </div>
              )}
              {plan && (
                <pre className="whitespace-pre-wrap font-mono text-xs text-slate-200 bg-slate-900/60 p-4 rounded-lg border border-slate-800/80 max-h-[360px] overflow-y-auto">
                  {plan}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}