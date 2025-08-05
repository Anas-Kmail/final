import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Calculator, Printer, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface WindowMeasurement {
  id: number;
  frameWidth: number;
  frameHeight: number;
   type: CalculationType;
  direction: 'Left' | 'Right';
}

interface CalculationResult {
  id: number;
  frameWidth: number;
  frameHeight: number;
  shutterWidth: number;
  shutterHeight: number;
  glassWidth: number;
  glassHeight: number;
  // Additional fields for Abajour
  boxWidth?: number;
  boxHeight?: number;
  uFrameHeight?: number;
  shelfWidth?: number;
  shelfHeight?: number;
  shelfQuantity?: number;
}

type CalculationType = "normal" | "abajour";

const AluminumCalculator = () => {
  const [measurements, setMeasurements] = useState<WindowMeasurement[]>([
  { id: 1, frameWidth: 0, frameHeight: 0, type: 'normal', direction: 'Right' }
]);
const [customerName, setCustomerName] = useState<string>('');

  const [results, setResults] = useState<CalculationResult[]>([]);
  const [calculationType, setCalculationType] = useState<CalculationType>("normal");
  const [numberOfWindows, setNumberOfWindows] = useState<number>(1);
  const { toast } = useToast();

const addMeasurement = () => {
  const newId = Math.max(...measurements.map(m => m.id)) + 1;
  const newMeasurements = [...measurements];
  newMeasurements.push({ id: newId, frameWidth: 0, frameHeight: 0, type: 'normal', direction: 'Right' });
  setMeasurements(newMeasurements);
};


  const removeMeasurement = (id: number) => {
    if (measurements.length > 1) {
      setMeasurements(measurements.filter(m => m.id !== id));
    }
  };

  const updateMeasurement = (id: number, field: 'frameWidth' | 'frameHeight', value: number) => {
    setMeasurements(measurements.map(m => 
      m.id === id ? { ...m, [field]: value } : m
    ));
  };

  const updateType = (id: number, newType: CalculationType) => {
  setMeasurements(prev => prev.map(m => m.id === id ? { ...m, type: newType } : m));
};

const updateDirection = (id: number, newDir: 'Left' | 'Right') => {
  setMeasurements(prev => prev.map(m => m.id === id ? { ...m, direction: newDir } : m));
};



  const updateNumberOfWindows = (newCount: number) => {
  setNumberOfWindows(newCount);

  if (newCount > measurements.length) {
    const newMeasurements = [...measurements];
    for (let i = measurements.length; i < newCount; i++) {
      const newId = Math.max(...newMeasurements.map(m => m.id)) + 1;
      newMeasurements.push({
        id: newId,
        frameWidth: 0,
        frameHeight: 0,
        type: calculationType, // 🟢 نستخدم القيمة الرئيسية
        direction: 'Right'
      });
    }
    setMeasurements(newMeasurements);
  } else if (newCount < measurements.length) {
    setMeasurements(measurements.slice(0, newCount));
  }
};


 const calculateAll = () => {
  const validMeasurements = measurements.filter(m => m.frameWidth > 0 && m.frameHeight > 0);
  
  if (validMeasurements.length === 0) {
    toast({
      title: "Invalid Input",
      description: "Please enter valid measurements for at least one window.",
      variant: "destructive"
    });
    return;
  }

  const calculatedResults: CalculationResult[] = validMeasurements.map(measurement => {
    const { type, direction } = measurement;

    if (type === "normal") {
      // Normal Window Calculation
      const frameWidth = measurement.frameWidth - 2.6;
      const frameHeight = measurement.frameHeight;
      const shutterWidth = frameWidth / 2;
      const shutterHeight = frameHeight - 6;
      const glassWidth = shutterWidth - 5;
      const glassHeight = shutterHeight - 9;

      return {
        id: measurement.id,
        frameWidth: Number(frameWidth.toFixed(2)),
        frameHeight: Number(frameHeight.toFixed(2)),
        shutterWidth: Number(shutterWidth.toFixed(2)),
        shutterHeight: Number(shutterHeight.toFixed(2)),
        glassWidth: Number(glassWidth.toFixed(2)),
        glassHeight: Number(glassHeight.toFixed(2))
      };
    } else {
      // Shutter (Abajour) Calculation
      const originalFrameWidth = measurement.frameWidth - 2.6;
      const originalFrameHeight = measurement.frameHeight;

      const adjustedFrameHeight = originalFrameHeight - 28;
      const shutterWidth = originalFrameWidth / 2;
      const shutterHeight = adjustedFrameHeight - 6;
      const glassWidth = shutterWidth - 5;
      const glassHeight = shutterHeight - 9;

      const boxWidth = originalFrameWidth + 2.6; // Full frame width
      const boxHeight = 28;
      const uFrameHeight = adjustedFrameHeight + 5;
      const shelfWidth = originalFrameWidth - 10 + 2.6;
      const shelfHeight = adjustedFrameHeight + 5;
      const shelfQuantity = Math.ceil(uFrameHeight / 5.5);

      return {
        id: measurement.id,
        frameWidth: Number(originalFrameWidth.toFixed(2)),
        frameHeight: Number(adjustedFrameHeight.toFixed(2)),
        shutterWidth: Number(shutterWidth.toFixed(2)),
        shutterHeight: Number(shutterHeight.toFixed(2)),
        glassWidth: Number(glassWidth.toFixed(2)),
        glassHeight: Number(glassHeight.toFixed(2)),
        boxWidth: Number(boxWidth.toFixed(2)),
        boxHeight: boxHeight,
        uFrameHeight: Number(uFrameHeight.toFixed(2)),
        shelfWidth: Number(shelfWidth.toFixed(2)),
        shelfHeight: Number(shelfHeight.toFixed(2)),
        shelfQuantity: shelfQuantity
      };
    }
  });

  setResults(calculatedResults);
  toast({
    title: "Calculations Complete",
    description: `Successfully calculated ${calculatedResults.length} window measurements.`
  });
};


const printResults = () => {
  if (results.length === 0) {
    toast({ title: "No Results", description: "Please calculate measurements first.", variant: "destructive" });
    return;
  }

  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const isAbajour = results.some(r => r.boxWidth !== undefined);

  const styles = `
    <style>
      body { font-family: Arial, sans-serif; margin: 20px; }
      table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
      th, td { border: 1px solid #333; padding: 8px; text-align: center; }
      th { background-color: #f5f5f5; font-weight: bold; }
      .page-break { page-break-after: always; }
    </style>
  `;

  const renderTable = (title: string, headers: string[], rows: (r: CalculationResult, idx: number) => string) => `
    <div class="page-break">
      <h2>${title}</h2>
      <table>
        <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>
          ${results.map((r, idx) => rows(r, idx)).join('')}
        </tbody>
      </table>
    </div>
  `;

const html = `
  <html><head><title>Aluminum Calc Report</title>${styles}</head><body>
    <h1 style="text-align:center; margin-bottom: 10px;">Customer: ${customerName || "N/A"}</h1>


    ${renderTable(
  "Frame & Shutter Dimensions (مع النوع والاتجاه)",
  ["#", "Type (النوع)", "Direction (الاتجاه)", "Frame Width (عرض الحلق)", "Frame Height (طول الحلق)", "Shutter Width (عرض الدفة)", "Shutter Height (طول الدفة)"],
  (r, idx) => {
    const m = measurements.find(m => m.id === r.id);
    const typeLabel = m?.type === "abajour" ? "Abajour" : "Normal";
    const dirLabel = m?.type === "abajour" ? m.direction : "-";
    return `
      <tr>
        <td>${idx + 1}</td>
        <td>${typeLabel}</td>
        <td>${dirLabel}</td>
        <td>${r.frameWidth}</td>
        <td>${r.frameHeight}</td>
        <td>${r.shutterWidth}</td>
        <td>${r.shutterHeight}</td>
      </tr>
    `;
  }
)}


      ${renderTable(
        "Glass Dimensions",
        ["#", "Glass Width (عرض الزجاج)", "Glass Height (طول الزجاج)"],
        (r, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>${r.glassWidth}</td>
            <td>${r.glassHeight}</td>
          </tr>
        `
      )}

      ${isAbajour ? renderTable(
        "Shelf (الشلاف)",
        ["#", "Shelf Width (عرض الشلاف)", "Shelf Height (طول الشلاف)", "Shelf Qty (عدد الشلاف)"],
        (r, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>${r.shelfWidth}</td>
            <td>${r.shelfHeight}</td>
            <td>${r.shelfQuantity}</td>
          </tr>
        `
      ) : ''}

      ${isAbajour ? renderTable(
        "Box (Abajour Case)",
        ["#", "Box Width (عرض الصندوق)", "Box Height (طول الصندوق)"],
        (r, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>${r.boxWidth}</td>
            <td>${r.boxHeight}</td>
          </tr>
        `
      ) : ''}

      ${isAbajour ? renderTable(
        "U‑Frame Height (طول اليو)",
        ["#", "U‑Frame Height (طول اليو)"],
        (r, idx) => `
          <tr><td>${idx + 1}</td><td>${r.uFrameHeight}</td></tr>
        `
      ) : ''}

    </body></html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.print();
};



  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Aluminum Frame Calculator
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional measurement calculations for aluminum frames, shutters, and glass
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="p-6 shadow-card">
            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Calculator className="w-6 h-6 text-primary" />
              Window Measurements
            </h3>
            
            {/* Calculation Type and Number of Windows */}
              <div className="p-4 border border-border rounded-lg bg-background/30">
  <Label htmlFor="customer-name">Customer Name</Label>
  <Input
    id="customer-name"
    type="text"
    value={customerName}
    onChange={(e) => setCustomerName(e.target.value)}
    placeholder="Enter customer name"
    className="mt-1"
  />
</div>


            <div className="space-y-4 mb-6">
              <div className="p-4 border border-border rounded-lg bg-background/30">
                <Label htmlFor="calculation-type">Window Type</Label>
               <Select value={calculationType} onValueChange={(value: CalculationType) => {
  setCalculationType(value);
  setMeasurements(prev => prev.map(m => ({ ...m, type: value })));
}}>

                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select window type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal Window</SelectItem>
                    <SelectItem value="abajour">Shutter (Abajour)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="p-4 border border-border rounded-lg bg-background/30">
                <Label htmlFor="number-of-windows">Number of Windows</Label>
                <Select value={numberOfWindows.toString()} onValueChange={(value) => updateNumberOfWindows(parseInt(value))}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select number of windows" />
                  </SelectTrigger>
                  <SelectContent>
                   {Array.from({ length: 30 }, (_, i) => i + 1).map(num => (
    <SelectItem key={num} value={num.toString()}>
      {num} Window{num > 1 ? 's' : ''}
    </SelectItem>
  ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-6">
            {measurements.map((measurement, index) => (
  <div key={measurement.id} className="p-4 border rounded-lg bg-background/50">
    <h4 className="font-semibold mb-2">Window #{index + 1}</h4>
    
    {/* نوع النافذة */}
<div className="grid grid-cols-2 gap-4 mb-4">
  {/* نوع الشباك داخل كل نافذة */}
  <div className="col-span-2 md:col-span-1">
    <Label>Window Type</Label>
    <Select
      value={measurement.type}
      onValueChange={(value: CalculationType) => updateType(measurement.id, value)}
    >
      <SelectTrigger className="mt-1">
        <SelectValue placeholder="Type" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="normal">Normal</SelectItem>
        <SelectItem value="abajour">Shutter (Abajour)</SelectItem>
      </SelectContent>
    </Select>
  </div>

  {/* اتجاه الماتور يظهر فقط إذا نوع الشباك abajour */}
  {measurement.type === "abajour" && (
    <div className="col-span-2 md:col-span-1">
      <Label>Direction</Label>
      <Select
        value={measurement.direction}
        onValueChange={(value: 'Left' | 'Right') => updateDirection(measurement.id, value)}
      >
        <SelectTrigger className="mt-1">
          <SelectValue placeholder="Direction" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Left">Left</SelectItem>
          <SelectItem value="Right">Right</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )}
</div>


    {/* القياسات */}
    <div className="grid grid-cols-2 gap-4 mt-6">
      <div>
        <Label htmlFor={`width-${measurement.id}`}>Frame Width (عرض الحلق)</Label>
        <Input
          id={`width-${measurement.id}`}
          type="number"
          step="0.1"
          value={measurement.frameWidth || ''}
          onChange={(e) => updateMeasurement(measurement.id, 'frameWidth', parseFloat(e.target.value)||0)}
        />
      </div>
      <div>
        <Label htmlFor={`height-${measurement.id}`}>Frame Height (طول الحلق)</Label>
        <Input
          id={`height-${measurement.id}`}
          type="number"
          step="0.1"
          value={measurement.frameHeight || ''}
          onChange={(e) => updateMeasurement(measurement.id, 'frameHeight', parseFloat(e.target.value)||0)}
        />
      </div>
    </div>
  </div>
))}

              
              <div className="flex gap-3">
                <Button 
                  onClick={calculateAll}
                  variant="workshop"
                  className="flex items-center gap-2 flex-1"
                >
                  <Calculator className="w-4 h-4" />
                  Calculate All
                </Button>
              </div>
            </div>
          </Card>

          {/* Results Section */}
          <Card className="p-6 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <Calculator className="w-6 h-6 text-primary" />
                Calculation Results
              </h3>
              
              {results.length > 0 && (
                <Button 
                  onClick={printResults}
                  variant="contact"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  Print
                </Button>
              )}
            </div>
            
            {results.length > 0 ? (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {results.map((result, index) => (
                  <div key={result.id} className="p-4 border border-border rounded-lg bg-background/50">
                    <h4 className="font-semibold text-foreground mb-3">Window #{index + 1}</h4>
                    
                     <div className="grid grid-cols-2 gap-3 text-sm">
                       <div className="flex justify-between">
                         <span className="text-muted-foreground">Frame Size:</span>
                         <span className="font-medium">{result.frameWidth} × {result.frameHeight} cm</span>
                       </div>
                       
                       <div className="flex justify-between">
                         <span className="text-muted-foreground">Shutter Size:</span>
                         <span className="font-medium">{result.shutterWidth} × {result.shutterHeight} cm</span>
                       </div>
                       
                       <div className="flex justify-between col-span-2 pt-2 border-t border-border">
                         <span className="text-muted-foreground">Glass Size:</span>
                         <span className="font-bold text-primary">{result.glassWidth} × {result.glassHeight} cm</span>
                       </div>
                       
                       {/* Additional Abajour fields */}
                       {result.boxWidth && (
                         <>
                           <div className="flex justify-between col-span-2 pt-2 border-t border-border">
                             <span className="text-muted-foreground">Box (Abajour Case):</span>
                             <span className="font-medium">{result.boxWidth} × {result.boxHeight} cm</span>
                           </div>
                           
                           <div className="flex justify-between">
                             <span className="text-muted-foreground">U-Frame Height:</span>
                             <span className="font-medium">{result.uFrameHeight} cm</span>
                           </div>
                           
                           <div className="flex justify-between">
                             <span className="text-muted-foreground">Shelf (الشلاف):</span>
                             <span className="font-medium">{result.shelfWidth} × {result.shelfHeight} cm</span>
                           </div>

                           <div className="flex justify-between col-span-2">
                             <span className="text-muted-foreground">Shelf Quantity:</span>
                             <span className="font-bold text-primary">{result.shelfQuantity} pieces</span>
                           </div>
                         </>
                       )}
                     </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Calculator className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg mb-2">No calculations yet</p>
                <p>Enter measurements and click "Calculate All" to see results</p>
              </div>
            )}
          </Card>
        </div>
        
        {/* Formula Information */}
        <Card className="mt-8 p-6 bg-gradient-aluminum shadow-card">
          <h3 className="text-xl font-bold text-foreground mb-4">
            Calculation Formulas - {calculationType === "normal" ? "Normal Window" : "Shutter (Abajour)"}
          </h3>
          {calculationType === "normal" ? (
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p><strong>Frame dimensions:</strong> Recorded as entered</p>
                <p><strong>Shutter Width:</strong> (Frame Width - 2.6) ÷ 2</p>
                <p><strong>Shutter Height:</strong> Frame Height - 6</p>
              </div>
              <div>
                <p><strong>Glass Width:</strong> Shutter Width - 5</p>
                <p><strong>Glass Height:</strong> Shutter Height - 9</p>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <p><strong>Frame Height:</strong> (Input Height - 28) for cutting</p>
                <p><strong>Shutter Width:</strong> (Frame Width - 2.6) ÷ 2</p>
                <p><strong>Shutter Height:</strong> Frame Height - 6</p>
                <p><strong>Glass Width:</strong> Shutter Width - 5</p>
                <p><strong>Glass Height:</strong> Shutter Height - 9</p>
              </div>
              <div>
                <p><strong>Box Width:</strong> Frame Width (full width)</p>
                <p><strong>Box Height:</strong> 28 cm</p>
                <p><strong>U-Frame Height:</strong> (Original Height - 28) + 5</p>
              </div>
              <div>
                <p><strong>Shelf Width:</strong> Frame Width - 10 cm</p>
                <p><strong>Shelf Height:</strong> (Original Height - 28) + 5</p>
                <p><strong>Shelf Quantity:</strong> RoundUp(U-Frame Height ÷ 5.5)</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
};

export default AluminumCalculator;