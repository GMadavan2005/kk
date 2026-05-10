const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'melodyboxd', 'src', 'pages', 'AdminDashboard.tsx');
let content = fs.readFileSync(filePath, 'utf-8');

// First, we need to inject the fetch logic into AdminDashboard component or create a wrapping hook.
// Since we want these tabs to fetch if needed, we can write a dedicated component that handles fetching the images.

const newComponents = `
function useVisualizations() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (data) return;
    setLoading(true);
    fetch(\`\${import.meta.env.VITE_BACKEND_URL}/admin/metrics/visualizations\`)
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(e => {
        console.error(e);
        setLoading(false);
      });
  }, [data]);

  return { data, loading };
}

function LoaderDisplay() {
  return (
    <div className="flex flex-col items-center justify-center p-24 bg-slate-900/50 rounded-xl border border-border min-h-[500px]">
      <Loader2 className="w-12 h-12 animate-spin text-[#00FF7F] mb-6" />
      <h3 className="text-xl font-bold text-white mb-2">Rendering Deep Ensemble Visualizations</h3>
      <p className="text-muted-foreground font-mono text-sm max-w-md text-center">
        Executing NumPy processing & Matplotlib aggressive backend buffering...
      </p>
    </div>
  );
}

function SocialDNALabView() {
  const { data, loading } = useVisualizations();
  
  return (
    <div className="space-y-8 pb-12 animate-in fade-in">
      <div className="border-b border-border pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center text-[#00FF7F]">
            <Users className="w-8 h-8 mr-3" /> Model 1: User Similarity
          </h2>
          <p className="text-muted-foreground mt-1">Genuine Matplotlib Agg Plot (PCA & KNN)</p>
        </div>
      </div>
      {loading || !data?.user_similarity ? <LoaderDisplay /> : (
        <div className="bg-[#0f172a] rounded-xl p-4 border border-border flex items-center justify-center overflow-hidden shadow-2xl">
           <img src={data.user_similarity} alt="User Similarity Plot" className="w-full h-auto object-contain max-h-[600px] rounded-lg" />
        </div>
      )}
    </div>
  );
}

function ClusteringLabView() {
  const { data, loading } = useVisualizations();

  return (
    <div className="space-y-8 pb-12 animate-in fade-in">
      <div className="border-b border-border pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center text-[#00FF7F]">
            <Target className="w-8 h-8 mr-3" /> Model 2: Genre Intelligence
          </h2>
          <p className="text-muted-foreground mt-1">Mathematical Validation via K-Means Voronoi Partitions</p>
        </div>
      </div>
      {loading || !data?.genre_intelligence ? <LoaderDisplay /> : (
        <div className="bg-[#0f172a] rounded-xl p-4 border border-border flex items-center justify-center overflow-hidden shadow-2xl">
           <img src={data.genre_intelligence} alt="Genre Intelligence Plot" className="w-full h-auto object-contain max-h-[600px] rounded-lg" />
        </div>
      )}
    </div>
  );
}

function DecisionLogicLabView() {
  const { data, loading } = useVisualizations();

  return (
    <div className="space-y-8 pb-12 animate-in fade-in">
      <div className="border-b border-border pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center text-amber-500">
            <Activity className="w-8 h-8 mr-3" /> Model 3: Content Moderation
          </h2>
          <p className="text-muted-foreground mt-1">Seaborn Heatmap Confusion Matrix</p>
        </div>
      </div>
      {loading || !data?.content_moderation ? <LoaderDisplay /> : (
        <div className="bg-[#0f172a] rounded-xl p-4 border border-border flex items-center justify-center overflow-hidden shadow-2xl">
           <img src={data.content_moderation} alt="Content Moderation Matrix" className="w-full h-auto object-contain max-h-[600px] rounded-lg" />
        </div>
      )}
    </div>
  );
}

function PredictiveLabView() {
  const { data, loading } = useVisualizations();

  return (
    <div className="space-y-8 pb-12 animate-in fade-in">
      <div className="border-b border-border pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center text-[#FF1493]">
            <TrendingUp className="w-8 h-8 mr-3" /> Model 4: Future Trajectory
          </h2>
          <p className="text-muted-foreground mt-1">Polynomial Regression using Scikit-Learn Pipeline</p>
        </div>
      </div>
      {loading || !data?.forecasting ? <LoaderDisplay /> : (
        <div className="bg-[#0f172a] rounded-xl p-4 border border-border flex items-center justify-center overflow-hidden shadow-2xl">
           <img src={data.forecasting} alt="Viral Forecast Plot" className="w-full h-auto object-contain max-h-[600px] rounded-lg" />
        </div>
      )}
    </div>
  );
}

function EngineOverviewView() {
  const { data, loading } = useVisualizations();

  return (
    <div className="space-y-8 pb-12 animate-in fade-in">
      <div className="border-b border-border pb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center text-primary">
            <BrainCircuit className="w-8 h-8 mr-3" /> The Master Formula (XAI)
          </h2>
          <p className="text-muted-foreground mt-1">Feature Importance Weights mapped by Matplotlib</p>
        </div>
      </div>
      {loading || !data?.master_formula ? <LoaderDisplay /> : (
        <div className="bg-[#0f172a] rounded-xl p-4 border border-border flex items-center justify-center overflow-hidden shadow-2xl">
           <img src={data.master_formula} alt="Master Formula Features Plot" className="w-full h-auto object-contain max-h-[600px] rounded-lg" />
        </div>
      )}
    </div>
  );
}
`;

// Extract everything up to SocialDNALabView
const parts = content.split('function SocialDNALabView() {');
if (parts.length > 1) {
  content = parts[0] + newComponents;
  fs.writeFileSync(filePath, content);
  console.log('Successfully injected API Matplotlib Dashboard views.');
} else {
  console.log('Could not find split point.');
}
