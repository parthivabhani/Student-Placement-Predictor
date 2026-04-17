import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  Sparkles,
  TrendingUp,
  Users,
  Lightbulb,
  ArrowRight,
  Code,
  Database,
  BarChart3,
  Target,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <div className="h-6 w-6 flex items-center justify-center"><img src="/image.png" alt="KNN" className="h-5 w-5 object-cover" /></div>,
      title: "K-Nearest Neighbors",
      description: "Complete implementation of the KNN classification algorithm with Euclidean distance",
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: "Interactive Visualization",
      description: "Real-time accuracy curves, neighbor analysis, and prediction confidence metrics",
    },
    {
      icon: <Database className="h-6 w-6 text-primary" />,
      title: "Feature Scaling",
      description: "Compare predictions with and without normalization to understand scaling impact",
    },
    {
      icon: <Target className="h-6 w-6 text-primary" />,
      title: "Cross-Validation",
      description: "Leave-one-out validation for reliable accuracy estimation across K values",
    },
  ];

  const techStack = [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "Recharts",
    "Vite",
  ];

  return (
    <div className="min-h-screen bg-gradient-soft">
      {/* Header */}
      <header className="border-b border-border/60 bg-card/70 backdrop-blur-md sticky top-0 z-10">
        <div className="container flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow overflow-hidden">
              <img src="/image.png" alt="PlaceIQ Logo" className="h-8 w-8 object-cover" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">PlaceIQ</h1>
              <p className="text-xs text-muted-foreground">KNN Placement Predictor</p>
            </div>
          </Link>
          <Button onClick={() => navigate("/demo")} variant="outline" size="sm">
            Launch Model <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-6 bg-primary/10 text-primary hover:bg-primary/15 border-0">
            <Sparkles className="h-3 w-3 mr-1" /> Pattern Recognition CA 3
          </Badge>
          
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            K-Nearest Neighbors for
            <span className="block text-primary mt-2">
              Student Placement Prediction
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            An interactive machine learning model that predicts student placement outcomes 
            using the KNN algorithm with real-time visualization and comprehensive analysis tools.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              onClick={() => navigate("/demo")} 
              size="lg" 
              className="bg-gradient-primary hover:opacity-95 transition-all shadow-glow text-base"
            >
              <GraduationCap className="h-5 w-5 mr-2" />
              Launch Model
            </Button>
            <Button variant="outline" size="lg" onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>
              <Lightbulb className="h-5 w-5 mr-2" />
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Student Info Section */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-soft border-border/60">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                <div className="h-6 w-6 flex items-center justify-center">
                  <img src="/image.png" alt="PlaceIQ Logo" className="h-5 w-5 object-cover" />
                </div>
                Project Developer
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Parthiv Bhavesh Abhani</h3>
                <p className="text-lg text-muted-foreground">PRN: 23070521106</p>
                <p className="text-md text-muted-foreground">Pattern Recognition Course</p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-2 pt-4">
                <Badge variant="secondary">Machine Learning</Badge>
                <Badge variant="secondary">Classification</Badge>
                <Badge variant="secondary">KNN Algorithm</Badge>
                <Badge variant="secondary">React Development</Badge>
                <Badge variant="secondary">TypeScript</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Key Features & Capabilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore the comprehensive implementation of KNN with advanced visualization and analysis tools
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-soft border-border/60 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="rounded-lg bg-primary/10 p-3">
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Stack */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Built With Modern Technologies</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, index) => (
              <Badge key={index} variant="outline" className="px-4 py-2 text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Project Highlights */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-soft border-border/60 bg-gradient-to-br from-primary/5 to-secondary/5">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-center mb-6">What You'll Discover</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">How K value affects prediction accuracy</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">Impact of feature scaling on KNN performance</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">Real-time nearest neighbor visualization</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">Cross-validation accuracy curves</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">Feature importance analysis</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm">Interactive parameter tuning</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            Ready to Explore KNN Classification?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Dive into the interactive model and see machine learning in action
          </p>
          <Button 
            onClick={() => navigate("/demo")} 
            size="lg" 
            className="bg-gradient-primary hover:opacity-95 transition-all shadow-glow text-base"
          >
            <TrendingUp className="h-5 w-5 mr-2" />
            Start Predicting
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 py-8">
        <div className="container text-center">
          <p className="text-sm text-muted-foreground">
            Pattern Recognition CA - 3:   KNN Implementation
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Developed by Parthiv Bhavesh Abhani (PRN: 23070521106)
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
