
import ContentBox from "@/components/ContentBox";
import ModelViewer from "@/components/ModelViewer";
import { Calendar, FileText, Play } from "lucide-react";

const PdClassic = () => {
  return (
    <div className="space-y-6">
      <ContentBox>
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Product Development Classic</h1>
        </div>
        
        <div className="prose prose-slate max-w-none">
          <p className="text-lg leading-relaxed mb-4">
            The Product Development Classic is the oldest and arguably most iconic tradition of the intro week. 
            Over the course of three days, you'll work in teams to build your own model vehicle designed to 
            complete a track inspired by En Svensk Klassiker – a series of four legendary Swedish endurance races.
          </p>
          
          <p className="mb-4">The course includes four different sections, each simulating the conditions of one of these races:</p>
          
          <ul className="space-y-2 mb-6">
            <li><strong>Snow</strong> - representing the Vasaloppet (cross-country skiing)</li>
            <li><strong>Asphalt</strong> - representing Vätternrundan (cycling)</li>
            <li><strong>Water</strong> - representing Vansbrosimningen (open water swimming)</li>
            <li><strong>Gravel</strong> - representing Lidingöloppet (cross-country running)</li>
          </ul>
          
          <p>
            Your goal is to design and build a model car that can handle this diverse terrain. The event is not 
            only a technical challenge but also a great way to bond with your team and get a hands-on start to 
            product development.
          </p>
        </div>
      </ContentBox>

      <div className="grid lg:grid-cols-2 gap-6">
        <ContentBox title="Schedule">
          <div className="text-center">
            <img 
              src="/lovable-uploads/fe3791bb-ed2f-4d3c-a6a3-89b93655b0c2.png" 
              alt="PD-Classic Schedule" 
              className="w-full max-w-2xl mx-auto rounded-lg shadow-md"
            />
          </div>
        </ContentBox>

        <ContentBox title="3D Model Viewer">
          <div className="text-center mb-4">
            <p className="text-card-foreground mb-4">
              Interactive 3D model viewer for vehicle designs. Upload .glb or .gltf files to display here.
            </p>
            <div className="bg-secondary rounded-lg border-2 border-dashed border-border p-8 min-h-[200px] flex items-center justify-center">
              <div className="text-center">
                <Play className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">3D Model Ready</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Upload .glb or .gltf file format for best results
                </p>
              </div>
            </div>
          </div>
        </ContentBox>
      </div>

      <ContentBox title="Competition Rules">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Vehicle Design & Race Rules</h3>
            <div className="prose prose-slate max-w-none text-sm">
              <p>The Product Development Classic challenges student teams to design and build a model vehicle that can navigate a course simulating four Swedish endurance races.</p>
              
              <h4 className="font-semibold mt-4 mb-2">Vehicle Requirements:</h4>
              <ul className="space-y-1">
                <li>Build a model All-Terrain Vehicle (ATV) capable of completing all four terrains in order</li>
                <li>Two competition categories: Fastest Vehicle and Most Innovative Vehicle</li>
                <li>Electric motors are limited to 4.5 V (overvolting is at your own risk)</li>
                <li>Decoration allowed using only provided materials</li>
              </ul>

              <h4 className="font-semibold mt-4 mb-2">Race Day Format:</h4>
              <ul className="space-y-1">
                <li>Each team gets 3 race runs – only the best time counts</li>
                <li>Vehicle must start with rear aligned to starting line</li>
                <li>Run complete when 100% of vehicle crosses end of gravel section</li>
              </ul>

              <h4 className="font-semibold mt-4 mb-2">Push Rules & Penalties:</h4>
              <ul className="space-y-1">
                <li>If stuck, one leader may push with one finger – each push costs +10 seconds</li>
                <li>Track deviation correction allowed without penalty</li>
                <li>No "sweeping" or repeated pushing while moving</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Lab, Materials & Tool Use Rules</h3>
            <div className="prose prose-slate max-w-none text-sm">
              <p>The project takes place in the Product and Systems Lab (PSL). All necessary tools and materials are provided – no personal items allowed.</p>
              
              <h4 className="font-semibold mt-4 mb-2">Materials Provided:</h4>
              <ul className="space-y-1">
                <li>Foam, plywood, screws (M2), and construction materials</li>
                <li>Shared items: duct tape, rubber bands</li>
                <li>Batteries: 6 at start, 6 brand new on race day</li>
              </ul>

              <h4 className="font-semibold mt-4 mb-2">Important Lab Rules:</h4>
              <ul className="space-y-1">
                <li>One workstation per group – no tool sharing between teams</li>
                <li>Large tools must be used at main tool table</li>
                <li>Soldering stations: 15-minute slots, max 2 members</li>
                <li>No food/drinks in lab</li>
                <li>Clean workstations after each session</li>
                <li>No water spills (sensitive floor infrastructure)</li>
              </ul>
            </div>
          </div>
        </div>
      </ContentBox>
    </div>
  );
};

export default PdClassic;
