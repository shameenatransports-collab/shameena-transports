import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { ErrorBoundary } from "@/components/system/ErrorBoundary";
import { ContentWatchdog } from "@/components/system/ContentWatchdog";

const Index = lazy(() => import("./pages/Index"));

const About = lazy(() => import("./pages/About"));
const Transportation = lazy(() => import("./pages/Transportation"));
const OpenBodyLorry = lazy(() => import("./pages/OpenBodyLorry"));
const ServiceAreas = lazy(() => import("./pages/ServiceAreas"));
const Contact = lazy(() => import("./pages/Contact"));
const LocalCitations = lazy(() => import("./pages/LocalCitations"));
const Privacy = lazy(() => import("./pages/Privacy"));
const DataRequest = lazy(() => import("./pages/DataRequest"));
const Terms = lazy(() => import("./pages/Terms"));
const AreasHub = lazy(() => import("./pages/seo/CoimbatoreCoverage").then((m) => ({ default: m.AreasHub })));
const IntentPage = lazy(() => import("./pages/seo/IntentPages").then((m) => ({ default: m.IntentPage })));
import { INTENT_SLUGS } from "./lib/seo/intent-slugs";
const LegacyRoute = lazy(() => import("./pages/LegacyRoute"));

// Programmatic SEO templates
const PillarCityPage = lazy(() => import("./pages/seo/PillarCityPage"));
const PillarSubPage = lazy(() => import("./pages/seo/PillarSubPage"));

const LanePages = lazy(() => import("./pages/seo/LanePages"));

// Shown while a page's own file loads: the shape of a page (dark banner, then content) instead of a
// white screen with a spinner. data-page-loading tells ContentWatchdog the page is still on its way.
function PageLoader() {
  return (
    <div data-page-loading aria-busy="true" className="min-h-screen bg-background">
      <span className="sr-only">Loading…</span>
      <div className="bg-primary pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container mx-auto px-4 space-y-5">
          <div className="h-7 w-48 rounded-full bg-primary-foreground/10" />
          <div className="h-10 md:h-14 w-full max-w-2xl rounded-xl bg-primary-foreground/10" />
          <div className="h-5 w-full max-w-xl rounded-lg bg-primary-foreground/10" />
        </div>
      </div>
    </div>
  );
}

const App = () => (
  <ErrorBoundary scope="App">
    <HelmetProvider>
          <Toaster />
          <BrowserRouter>
            <AnalyticsProvider>
              <ContentWatchdog />
              <ErrorBoundary scope="Routes">
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/about" element={<About />} />
                    {/* Pillar landing pages — must come before /:pillar/:city dynamic */}
                    <Route path="/transportation" element={<Transportation />} />
                    

                    {/* Pillar × sub-service (no city) */}
                    <Route path="/transportation/services/:sub" element={<PillarSubPage />} />
                    

                    <Route path="/transportation/from-coimbatore" element={<LanePages />} />
                    <Route path="/transportation/from-coimbatore/:destination" element={<LanePages />} />
                    <Route path="/transportation/industries/:industry" element={<LanePages />} />
                    <Route path="/transportation/coimbatore/areas" element={<AreasHub />} />
                    {INTENT_SLUGS.map((slug) => <Route key={slug} path={`/${slug}`} element={<IntentPage slug={slug} />} />)}
                    {/* Pillar × city */}
                    <Route path="/transportation/:city" element={<PillarCityPage />} />
                    

                    <Route path="/open-body-lorry-coimbatore" element={<OpenBodyLorry />} />

                    <Route path="/service-areas" element={<ServiceAreas />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/local-citations" element={<LocalCitations />} />
                    <Route path="/privacy" element={<Privacy />} />
                    <Route path="/data-request" element={<DataRequest />} />
                    <Route path="/terms" element={<Terms />} />
                    {/* Retired aliases are resolved without listing them as current pages. */}
                    <Route path="*" element={<LegacyRoute />} />
                  </Routes>
                </Suspense>
              </ErrorBoundary>
            </AnalyticsProvider>
          </BrowserRouter>
    </HelmetProvider>
  </ErrorBoundary>
);

export default App;
