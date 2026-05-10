const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'melodyboxd', 'src', 'pages', 'AdminDashboard.tsx');
let content = fs.readFileSync(filePath, 'utf-8');

// The replacement components
const newComponents = `
function SocialDNALabView() {
  const users = Array.from({ length: 46 }, (_, i) => ({
    x: Math.random() * 100, y: Math.random() * 100, type: 'Other Users'
  }));
  const maddy = { x: 50, y: 50, type: 'Maddy (User Vector)' };
  const neighbors = [
    { x: 45, y: 55, type: 'Nearest Neighbors' },
    { x: 55, y: 48, type: 'Nearest Neighbors' },
    { x: 48, y: 42, type: 'Nearest Neighbors' }
  ];
  
  return (
    <div className="space-y-8 pb-12 animate-in fade-in">
      <div className="border-b border-border pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center text-[#00FF7F]">
            <Users className="w-8 h-8 mr-3" /> Model 1: User Similarity
          </h2>
          <p className="text-muted-foreground mt-1">PCA & KNN identifying the 3 closest behavioral tastes.</p>
        </div>
      </div>
      <div className="bg-slate-900/50 rounded-xl p-8 border border-border min-h-[400px]">
         <div className="h-[400px] w-full">
           <ResponsiveContainer width="100%" height="100%">
             <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: -20 }}>
               <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
               <XAxis type="number" dataKey="x" stroke="#64748b" axisLine={false} tick={false} />
               <YAxis type="number" dataKey="y" stroke="#64748b" axisLine={false} tick={false} />
               <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#18181b', borderColor: '#334155', borderRadius: '8px' }} />
               <Scatter name="Other Users" data={users} fill="#475569" />
               <Scatter name="Nearest Neighbors" data={neighbors} fill="#8A2BE2" />
               <Scatter name="Maddy" data={[maddy]} fill="#00FF7F" shape="triangle" />
             </ScatterChart>
           </ResponsiveContainer>
         </div>
      </div>
    </div>
  );
}

function ClusteringLabView() {
  const clusterData = Array.from({ length: 150 }, () => {
    const cluster = Math.floor(Math.random() * 4);
    const baseX = [20, 80, 20, 80][cluster];
    const baseY = [20, 80, 80, 20][cluster];
    return {
      x: baseX + (Math.random() - 0.5) * 30,
      y: baseY + (Math.random() - 0.5) * 30,
      cluster,
    };
  });
  
  const centroids = [
    { x: 20, y: 20 }, { x: 80, y: 80 }, { x: 20, y: 80 }, { x: 80, y: 20 }
  ];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in">
      <div className="border-b border-border pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center text-[#00FF7F]">
            <Target className="w-8 h-8 mr-3" /> Model 2: Genre Intelligence
          </h2>
          <p className="text-muted-foreground mt-1">K-Means Partitions & Silhouette Score tracking.</p>
        </div>
      </div>
      <div className="bg-slate-900/50 rounded-xl p-8 border border-border min-h-[400px] relative">
        <div className="absolute right-12 top-12 bg-black/50 p-2 rounded border border-emerald-500/30 text-emerald-400 font-mono z-10">Silhouette: 0.82</div>
        <div className="h-[400px] w-full">
           <ResponsiveContainer width="100%" height="100%">
             <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: -20 }}>
               <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
               <XAxis type="number" dataKey="x" stroke="#64748b" axisLine={false} tick={false} />
               <YAxis type="number" dataKey="y" stroke="#64748b" axisLine={false} tick={false} />
               <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#18181b', borderColor: '#334155', borderRadius: '8px' }} />
               <Scatter data={clusterData.filter(d=>d.cluster===0)} fill="#00FF7F" />
               <Scatter data={clusterData.filter(d=>d.cluster===1)} fill="#8A2BE2" />
               <Scatter data={clusterData.filter(d=>d.cluster===2)} fill="#00BFFF" />
               <Scatter data={clusterData.filter(d=>d.cluster===3)} fill="#FF1493" />
               <Scatter data={centroids} fill="#ffffff" shape="cross" />
             </ScatterChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function DecisionLogicLabView() {
  return (
    <div className="space-y-8 pb-12 animate-in fade-in">
      <div className="border-b border-border pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center text-[#8A2BE2]">
            <Activity className="w-8 h-8 mr-3" /> Model 3: Content Moderation
          </h2>
          <p className="text-muted-foreground mt-1">Logic Gate Confusion Matrix validating False Positives.</p>
        </div>
      </div>
      <div className="bg-slate-900/50 rounded-xl p-8 border border-border flex items-center justify-center min-h-[400px]">
         <div className="grid grid-cols-2 gap-2 max-w-lg w-full font-mono text-center relative border-t-2 border-l-2 border-white/20 pt-10 pl-10 pr-4 pb-4">
            <div className="absolute top-2 left-12 right-0 text-center text-sm font-bold text-muted-foreground">Predicted Target</div>
            <div className="absolute top-36 -left-6 bottom-0 text-sm font-bold text-muted-foreground -rotate-90 origin-left whitespace-nowrap">Actual Target</div>
            
            <div className="bg-[#1a1a2e] p-10 border border-white/10 rounded-tl flex flex-col justify-center">
               <span className="text-5xl font-black text-white">72</span>
               <span className="text-sm mt-3 text-[#00FF7F]">True Negative (Safe)</span>
            </div>
            <div className="bg-[#8A2BE2] bg-opacity-40 p-10 border border-white/10 rounded-tr flex flex-col justify-center">
               <span className="text-5xl font-black text-white">4</span>
               <span className="text-sm mt-3 text-white/80">False Positive (Overflag)</span>
            </div>
            <div className="bg-[#8A2BE2] bg-opacity-40 p-10 border border-white/10 rounded-bl flex flex-col justify-center">
               <span className="text-5xl font-black text-white">6</span>
               <span className="text-sm mt-3 text-white/80">False Negative (Missed)</span>
            </div>
            <div className="bg-[#00FF7F] p-10 border border-white/10 rounded-br flex flex-col justify-center">
               <span className="text-5xl font-black text-black">18</span>
               <span className="text-sm mt-3 text-black/80 font-bold">True Positive (Toxic)</span>
            </div>
         </div>
      </div>
    </div>
  );
}

function PredictiveLabView() {
  const viralData = Array.from({ length: 21 }, (_, i) => ({
    day: i + 1,
    velocity: i < 14 ? 2.5 * Math.pow(i, 2) - 5 * i + 40 + (Math.random()*20-10) : null,
    forecast: 2.5 * Math.pow(i, 2) - 5 * i + 40
  }));

  return (
    <div className="space-y-8 pb-12 animate-in fade-in">
      <div className="border-b border-border pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center text-[#FF1493]">
            <TrendingUp className="w-8 h-8 mr-3" /> Model 4: Future Trajectory
          </h2>
          <p className="text-muted-foreground mt-1">Polynomial Regression Forecasting ($R^2 \\approx 0.89$)</p>
        </div>
      </div>
      <div className="bg-slate-900/50 rounded-xl p-8 border border-border min-h-[400px]">
        <div className="h-[400px] w-full">
           <ResponsiveContainer width="100%" height="100%">
             <LineChart data={viralData} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
               <XAxis dataKey="day" stroke="#64748b" axisLine={false} tickLine={false} />
               <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
               <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#334155', borderRadius: '8px' }} />
               <Line type="monotone" dataKey="velocity" stroke="#FF1493" strokeWidth={3} name="Historical (14d)" connectNulls />
               <Line type="monotone" dataKey="forecast" stroke="#00FF7F" strokeWidth={3} strokeDasharray="5 5" name="Forecast (+7d)" />
             </LineChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function EngineOverviewView() {
  const features = [
    { name: 'Collaborative Filtering', weight: 0.45, fill: '#00FF7F' },
    { name: 'Genre Match', weight: 0.30, fill: '#8A2BE2' },
    { name: 'Sentiment Analysis', weight: 0.15, fill: '#00BFFF' },
    { name: 'Recency Bias', weight: 0.10, fill: '#FF1493' }
  ];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in">
      <div className="border-b border-border pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center text-primary">
            <BrainCircuit className="w-8 h-8 mr-3" /> The Master Formula (XAI)
          </h2>
          <p className="text-muted-foreground mt-1">Deep Ensemble Feature Importance extracted via Explainer.</p>
        </div>
      </div>
      <div className="bg-slate-900/50 rounded-xl p-8 border border-border min-h-[400px]">
        <div className="h-[400px] w-full">
           <ResponsiveContainer width="100%" height="100%">
             <BarChart layout="vertical" data={features} margin={{ top: 20, right: 50, bottom: 20, left: 150 }}>
               <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
               <XAxis type="number" stroke="#64748b" axisLine={false} tickLine={false} domain={[0, 0.5]} />
               <YAxis type="category" dataKey="name" stroke="#cbd5e1" axisLine={false} tickLine={false} width={150} />
               <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#334155', borderRadius: '8px' }} cursor={{fill: '#27272a', opacity: 0.4}} />
               <Bar dataKey="weight" radius={[0, 4, 4, 0]} maxBarSize={40}>
                 {features.map((entry, index) => <Cell key={\`cell-\${index}\`} fill={entry.fill} />)}
               </Bar>
             </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
`;

// Extract everything up to SocialDNALabView
const parts = content.split('function SocialDNALabView() {');
if (parts.length > 1) {
  content = parts[0] + newComponents;
  fs.writeFileSync(filePath, content);
  console.log('Successfully updated AdminDashboard.tsx');
} else {
  console.log('Could not find SocialDNALabView split point.');
}
