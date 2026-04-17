import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  GraduationCap,
  Sparkles,
  TrendingUp,
  Users,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Loader2,
  Activity,
  BarChart3,
} from "lucide-react";
import { Link } from "react-router-dom";
import { dataset, featureKeys, featureLabels } from "@/lib/dataset";
import { knnPredict, accuracyCurve, type PredictionResult, type Input as KnnInput } from "@/lib/knn";

const defaultInput: KnnInput = {
  cgpa: 7.5,
  projects: 3,
  internships: 1,
  aptitude: 75,
  communication: 7,
  logical: 7,
};

const Index = () => {
  const [input, setInput] = useState<KnnInput>(defaultInput);
  const [k, setK] = useState(5);
  const [scale, setScale] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);

  const accCurveScaled = useMemo(() => accuracyCurve(true), []);
  const accCurveRaw = useMemo(() => accuracyCurve(false), []);
  const accCurve = useMemo(
    () =>
      accCurveScaled.map((p, i) => ({
        k: p.k,
        scaled: p.accuracy,
        raw: accCurveRaw[i].accuracy,
      })),
    [accCurveScaled, accCurveRaw]
  );

  // Live recompute when k or scale changes (after first prediction)
  useEffect(() => {
    if (result) {
      setResult(knnPredict(input, k, scale));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k, scale]);

  const handlePredict = () => {
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(knnPredict(input, k, scale));
      setLoading(false);
    }, 700);
  };

  const update = (key: keyof KnnInput, value: number) =>
    setInput((p) => ({ ...p, [key]: value }));

  const currentAccuracy =
    (scale ? accCurveScaled : accCurveRaw).find((a) => a.k === k)?.accuracy ?? 0;

  return (
    <div className="min-h-screen bg-gradient-soft">
      {/* Header */}
      <header className="border-b border-border/60 bg-card/70 backdrop-blur-md sticky top-0 z-10">
        <div className="container flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow overflow-hidden">
              <img src="/image.png" alt="PlaceIQ Logo" className="h-8 w-8 object-cover" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">PlaceIQ</h1>
              <p className="text-xs text-muted-foreground">KNN Placement Predictor</p>
            </div>
          </Link>
          <Badge variant="secondary" className="hidden sm:flex gap-1.5">
            <Activity className="h-3 w-3" /> ML Mini Project
          </Badge>
        </div>
      </header>

      {/* Hero */}
      <section className="container py-12 md:py-16 text-center">
        <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/15 border-0">
          <Sparkles className="h-3 w-3 mr-1" /> K-Nearest Neighbors
        </Badge>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Predict Student <span className="text-primary">Placements</span> with KNN
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          An interactive model of the K-Nearest Neighbors algorithm! <br/>Explore how K, scaling, and student profiles affect placement predictions.<br/>(Demonstrated using a real dataset from Kaggle)
        </p>
      </section>

      <main className="container pb-20 space-y-8">
        {/* Form + Result */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Input Form */}
          <Card className="lg:col-span-3 shadow-soft border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Student Profile
              </CardTitle>
              <CardDescription>Enter the candidate's academic and skill metrics.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <NumberField label="CGPA (0–10)" value={input.cgpa} min={0} max={10} step={0.1}
                  onChange={(v) => update("cgpa", v)} />
                <NumberField label="Projects" value={input.projects} min={0} max={15} step={1}
                  onChange={(v) => update("projects", v)} />
                <NumberField label="Internships" value={input.internships} min={0} max={5} step={1}
                  onChange={(v) => update("internships", v)} />
                <NumberField label="Aptitude (0–100)" value={input.aptitude} min={0} max={100} step={1}
                  onChange={(v) => update("aptitude", v)} />
                <NumberField label="Communication (1–10)" value={input.communication} min={1} max={10} step={1}
                  onChange={(v) => update("communication", v)} />
                <NumberField label="Logical Reasoning (1–10)" value={input.logical} min={1} max={10} step={1}
                  onChange={(v) => update("logical", v)} />
              </div>

              <Button
                onClick={handlePredict}
                disabled={loading}
                size="lg"
                className="w-full bg-gradient-primary hover:opacity-95 transition-all shadow-glow text-base"
              >
                {loading ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Running KNN...</>
                ) : (
                  <><Sparkles className="h-4 w-4 mr-2" /> Predict Placement</>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Result */}
          <Card className="lg:col-span-2 shadow-soft border-border/60 overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Prediction
              </CardTitle>
              <CardDescription>Result computed using K = {k}, {scale ? "scaled" : "raw"} features.</CardDescription>
            </CardHeader>
            <CardContent>
              {!result && !loading && (
                <div className="text-center py-12 text-muted-foreground">
                  <div className="h-12 w-12 mx-auto mb-3 opacity-30 flex items-center justify-center">
                    <img src="/image.png" alt="PlaceIQ Logo" className="h-10 w-10 object-cover" />
                  </div>
                  <p className="text-sm">Enter a profile and click predict.</p>
                </div>
              )}
              {loading && (
                <div className="text-center py-12">
                  <Loader2 className="h-12 w-12 mx-auto mb-3 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground">Finding nearest neighbors...</p>
                </div>
              )}
              {result && !loading && (
                <div className="space-y-4 animate-fade-in-up">
                  <div className={`rounded-xl p-6 text-center ${result.prediction === 1 ? "bg-gradient-success" : "bg-gradient-danger"}`}>
                    {result.prediction === 1 ? (
                      <CheckCircle2 className="h-10 w-10 mx-auto mb-2 text-primary-foreground" />
                    ) : (
                      <XCircle className="h-10 w-10 mx-auto mb-2 text-primary-foreground" />
                    )}
                    <div className="text-3xl font-bold text-primary-foreground">
                      {result.prediction === 1 ? "Placed" : "Not Placed"}
                    </div>
                    <div className="text-sm text-primary-foreground/90 mt-1">
                      Confidence: {(result.confidence * 100).toFixed(0)}%
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg border bg-card p-3 text-center">
                      <div className="text-xs text-muted-foreground">Placed votes</div>
                      <div className="text-2xl font-bold text-success">{result.votesPlaced}</div>
                    </div>
                    <div className="rounded-lg border bg-card p-3 text-center">
                      <div className="text-xs text-muted-foreground">Not placed</div>
                      <div className="text-2xl font-bold text-destructive">{result.votesNot}</div>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Prediction based on the {k} nearest student profiles in the dataset using Euclidean distance{scale ? " on normalized features" : ""}.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* K Experiment + Scaling Toggle */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="shadow-soft border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Experiment with K
              </CardTitle>
              <CardDescription>Slide to see how the K value influences the prediction.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Current K</Label>
                <Badge variant="secondary" className="text-base font-bold">{k}</Badge>
              </div>
              <Slider value={[k]} min={1} max={15} step={1} onValueChange={(v) => setK(v[0])} />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>1</span><span>15</span>
              </div>
              <div className="rounded-lg bg-muted/50 p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Estimated accuracy at K={k}</span>
                  <span className="font-bold text-primary">{currentAccuracy.toFixed(1)}%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Feature Scaling
              </CardTitle>
              <CardDescription>Compare predictions with and without normalization.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <div className="font-medium">{scale ? "Scaling: ON" : "Scaling: OFF"}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {scale ? "Features normalized to [0,1]" : "Raw values used directly"}
                  </div>
                </div>
                <Switch checked={scale} onCheckedChange={setScale} />
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border bg-card p-3">
                  <div className="text-xs text-muted-foreground">Avg accuracy (scaled)</div>
                  <div className="text-xl font-bold text-success">
                    {(accCurveScaled.reduce((a, b) => a + b.accuracy, 0) / 15).toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-lg border bg-card p-3">
                  <div className="text-xs text-muted-foreground">Avg accuracy (raw)</div>
                  <div className="text-xl font-bold text-warning">
                    {(accCurveRaw.reduce((a, b) => a + b.accuracy, 0) / 15).toFixed(1)}%
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Accuracy Chart */}
        <Card className="shadow-soft border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Accuracy vs K
            </CardTitle>
            <CardDescription>Leave-one-out cross-validation accuracy across K values.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer>
                <LineChart data={accCurve} margin={{ top: 10, right: 20, bottom: 5, left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="k" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="scaled" stroke="hsl(var(--primary))" strokeWidth={2.5}
                    dot={{ r: 3 }} name="With Scaling" />
                  <Line type="monotone" dataKey="raw" stroke="hsl(var(--warning))" strokeWidth={2.5}
                    dot={{ r: 3 }} name="Without Scaling" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Nearest Neighbors */}
        {result && (
          <Card className="shadow-soft border-border/60 animate-fade-in-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Top {result.neighbors.length} Nearest Neighbors
              </CardTitle>
              <CardDescription>The students whose profiles are most similar to the input.</CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>Distance</TableHead>
                    {featureKeys.map((f) => (
                      <TableHead key={f}>{featureLabels[f]}</TableHead>
                    ))}
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.neighbors.map((n, i) => (
                    <TableRow key={n.index} className={n.student.placed === 1 ? "bg-success/5" : "bg-destructive/5"}>
                      <TableCell className="font-medium">#{i + 1}</TableCell>
                      <TableCell className="font-mono text-xs">{n.distance.toFixed(3)}</TableCell>
                      {featureKeys.map((f) => (
                        <TableCell key={f}>{n.student[f]}</TableCell>
                      ))}
                      <TableCell className="text-right">
                        {n.student.placed === 1 ? (
                          <Badge className="bg-success text-success-foreground hover:bg-success">Placed</Badge>
                        ) : (
                          <Badge variant="destructive">Not Placed</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* KNN Visualization */}
        <Card className="shadow-soft border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              KNN Visualization
            </CardTitle>
            <CardDescription>
              2D scatter plot showing student data distribution and K nearest neighbors for the current prediction.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer>
                <LineChart margin={{ top: 20, right: 120, bottom: 80, left: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="cgpa" 
                    domain={[5, 10]}
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    label={{ value: 'CGPA', position: 'insideBottom', offset: -5 }}
                  />
                  <YAxis 
                    dataKey="aptitude" 
                    domain={[40, 100]}
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    label={{ value: 'Aptitude Score', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                    formatter={(value, name) => [value, name === 'cgpa' ? 'CGPA' : 'Aptitude']}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: 12 }} 
                    verticalAlign="top" 
                    height={36}
                    iconType="circle"
                  />
                  <Line 
                    type="monotone"
                    dataKey="aptitude"
                    data={dataset.filter(d => d.placed === 1)}
                    stroke="hsl(var(--success))"
                    strokeWidth={0}
                    dot={{ fill: "hsl(var(--success))", fillOpacity: 0.6, r: 4 }}
                    name="Placed Students"
                  />
                  <Line 
                    type="monotone"
                    dataKey="aptitude"
                    data={dataset.filter(d => d.placed === 0)}
                    stroke="hsl(var(--destructive))"
                    strokeWidth={0}
                    dot={{ fill: "hsl(var(--destructive))", fillOpacity: 0.6, r: 4 }}
                    name="Not Placed Students"
                  />
                  {result && (
                    <>
                      <Line
                        type="monotone"
                        dataKey="aptitude"
                        data={[{ cgpa: input.cgpa, aptitude: input.aptitude }]}
                        stroke="hsl(var(--primary))"
                        strokeWidth={0}
                        dot={{ fill: "hsl(var(--primary))", r: 8 }}
                        name="Current Input"
                      />
                      <Line
                        type="monotone"
                        dataKey="aptitude"
                        data={result.neighbors.slice(0, k).map(n => ({
                          cgpa: n.student.cgpa,
                          aptitude: n.student.aptitude
                        }))}
                        stroke="hsl(var(--warning))"
                        strokeWidth={0}
                        dot={{ fill: "hsl(var(--warning))", r: 6, strokeWidth: 2 }}
                        name={`K=${k} Nearest Neighbors`}
                      />
                    </>
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-xs text-muted-foreground">
              <p>Visualization uses CGPA and Aptitude features - the two strongest predictors of placement.</p>
              {result && (
                <p className="mt-1">
                  Yellow dots show the {k} nearest neighbors to your input (larger blue dot). 
                  Distance calculated using all {featureKeys.length} features.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Dataset */}
        <Card className="shadow-soft border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Training Dataset
            </CardTitle>
            <CardDescription>A portion of the student records used by the KNN model for training and prediction.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-h-96 overflow-auto rounded-lg border">
              <Table>
                <TableHeader className="sticky top-0 bg-muted/80 backdrop-blur">
                  <TableRow>
                    {featureKeys.map((f) => (
                      <TableHead key={f}>{featureLabels[f]}</TableHead>
                    ))}
                    <TableHead className="text-right">Placement</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dataset.map((s, i) => (
                    <TableRow key={i}>
                      {featureKeys.map((f) => (
                        <TableCell key={f}>{s[f]}</TableCell>
                      ))}
                      <TableCell className="text-right">
                        {s.placed === 1 ? (
                          <Badge className="bg-success text-success-foreground hover:bg-success">Yes</Badge>
                        ) : (
                          <Badge variant="outline">No</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* About + Insights */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="shadow-soft border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="h-5 w-5 flex items-center justify-center">
                  <img src="/image.png" alt="PlaceIQ Logo" className="h-4 w-4 object-cover" />
                </div>
                About the Model
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-3 leading-relaxed">
              <p>
                <strong className="text-foreground">K-Nearest Neighbors (KNN)</strong> is a simple, intuitive supervised learning algorithm. Given a new data point, it looks at the <em>K</em> closest training samples and predicts the majority class among them.
              </p>
              <p>
                Distance is measured using the <strong className="text-foreground">Euclidean</strong> metric. Because features have different ranges (CGPA is 0–10, Aptitude is 0–100), <strong className="text-foreground">normalization</strong> ensures every feature contributes fairly to the distance.
              </p>
              <p>
                Choosing the right <strong className="text-foreground">K</strong> matters: too small and predictions become noisy; too large and important local patterns are washed out.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-border/60">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Conclusion & Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2 leading-relaxed">
              <p>From the dataset and experiments above:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong className="text-foreground">CGPA</strong> and <strong className="text-foreground">Aptitude</strong> are the strongest indicators of placement.</li>
                <li><strong className="text-foreground">Internships</strong> and <strong className="text-foreground">projects</strong> significantly boost the chances when academics are average.</li>
                <li><strong className="text-foreground">Communication skills</strong> often tip borderline candidates toward "Placed".</li>
                <li>Feature scaling typically improves KNN accuracy because Aptitude (0–100) would otherwise dominate distance calculations.</li>
                <li>Mid-range K values (5–9) tend to give the most stable results.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t border-border/60 py-6">
        <div className="container text-center text-xs text-muted-foreground">
          Built as an academic ML model • KNN runs entirely in your browser
        </div>
      </footer>
    </div>
  );
};

function NumberField({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      <Input
        type="number"
        defaultValue={value}
        min={min}
        max={max}
        step={step}
        onBlur={(e) => {
          const v = parseFloat(e.target.value);
          if (!isNaN(v)) onChange(Math.max(min, Math.min(max, v)));
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            const v = parseFloat((e.target as HTMLInputElement).value);
            if (!isNaN(v)) onChange(Math.max(min, Math.min(max, v)));
          }
        }}
        className="bg-background"
      />
    </div>
  );
}

export default Index;
