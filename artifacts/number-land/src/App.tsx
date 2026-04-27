import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import IntegersLesson from "@/pages/lessons/integers";
import FractionsLesson from "@/pages/lessons/fractions";
import DecimalsLesson from "@/pages/lessons/decimals";
import QuizzesHub from "@/pages/quizzes";
import IntegersQuiz from "@/pages/quizzes/integers";
import FractionsQuiz from "@/pages/quizzes/fractions";
import DecimalsQuiz from "@/pages/quizzes/decimals";
import JoinPage from "@/pages/join";
import AdminHome from "@/pages/admin";
import AdminGroupPage from "@/pages/admin/group";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        
        <Route path="/lessons/integers" component={IntegersLesson} />
        <Route path="/lessons/fractions" component={FractionsLesson} />
        <Route path="/lessons/decimals" component={DecimalsLesson} />
        
        <Route path="/quizzes" component={QuizzesHub} />
        <Route path="/quizzes/integers" component={IntegersQuiz} />
        <Route path="/quizzes/fractions" component={FractionsQuiz} />
        <Route path="/quizzes/decimals" component={DecimalsQuiz} />

        <Route path="/join" component={JoinPage} />
        <Route path="/admin" component={AdminHome} />
        <Route path="/admin/groups/:code" component={AdminGroupPage} />

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
