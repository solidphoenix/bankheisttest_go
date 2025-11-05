export interface OpioidData {
  name: string;
  mmeConversionFactor: number; // Morphine Milligram Equivalent conversion factor
  routes: {
    [key: string]: {
      bioavailability: number; // percentage (0-1)
      onsetMinutes: number;
      peakMinutes: number;
      durationHours: number;
    };
  };
}

export const opioids: { [key: string]: OpioidData } = {
  morphine: {
    name: "Morphine",
    mmeConversionFactor: 1,
    routes: {
      IV: { bioavailability: 1.0, onsetMinutes: 5, peakMinutes: 20, durationHours: 4 },
      IM: { bioavailability: 1.0, onsetMinutes: 10, peakMinutes: 30, durationHours: 4 },
      SC: { bioavailability: 1.0, onsetMinutes: 15, peakMinutes: 50, durationHours: 4 },
      PO: { bioavailability: 0.3, onsetMinutes: 30, peakMinutes: 60, durationHours: 4 },
      "PO-ER": { bioavailability: 0.3, onsetMinutes: 60, peakMinutes: 180, durationHours: 12 },
    },
  },
  fentanyl: {
    name: "Fentanyl",
    mmeConversionFactor: 100,
    routes: {
      IV: { bioavailability: 1.0, onsetMinutes: 1, peakMinutes: 5, durationHours: 0.5 },
      IM: { bioavailability: 1.0, onsetMinutes: 7, peakMinutes: 20, durationHours: 1 },
      SC: { bioavailability: 0.9, onsetMinutes: 7, peakMinutes: 20, durationHours: 1 },
      Transdermal: { bioavailability: 0.92, onsetMinutes: 360, peakMinutes: 1440, durationHours: 72 },
      Buccal: { bioavailability: 0.5, onsetMinutes: 15, peakMinutes: 30, durationHours: 2 },
      Intranasal: { bioavailability: 0.89, onsetMinutes: 10, peakMinutes: 20, durationHours: 1 },
    },
  },
  hydromorphone: {
    name: "Hydromorphone",
    mmeConversionFactor: 5,
    routes: {
      IV: { bioavailability: 1.0, onsetMinutes: 5, peakMinutes: 15, durationHours: 3 },
      IM: { bioavailability: 1.0, onsetMinutes: 15, peakMinutes: 30, durationHours: 4 },
      SC: { bioavailability: 1.0, onsetMinutes: 15, peakMinutes: 30, durationHours: 4 },
      PO: { bioavailability: 0.5, onsetMinutes: 30, peakMinutes: 60, durationHours: 4 },
      "PO-ER": { bioavailability: 0.5, onsetMinutes: 60, peakMinutes: 180, durationHours: 12 },
    },
  },
  oxycodone: {
    name: "Oxycodone",
    mmeConversionFactor: 1.5,
    routes: {
      PO: { bioavailability: 0.6, onsetMinutes: 20, peakMinutes: 60, durationHours: 4 },
      "PO-ER": { bioavailability: 0.6, onsetMinutes: 60, peakMinutes: 180, durationHours: 12 },
      IV: { bioavailability: 1.0, onsetMinutes: 5, peakMinutes: 15, durationHours: 3 },
    },
  },
  hydrocodone: {
    name: "Hydrocodone",
    mmeConversionFactor: 1,
    routes: {
      PO: { bioavailability: 0.7, onsetMinutes: 30, peakMinutes: 60, durationHours: 4 },
      "PO-ER": { bioavailability: 0.7, onsetMinutes: 60, peakMinutes: 180, durationHours: 12 },
    },
  },
  codeine: {
    name: "Codeine",
    mmeConversionFactor: 0.15,
    routes: {
      PO: { bioavailability: 0.5, onsetMinutes: 30, peakMinutes: 60, durationHours: 4 },
      IM: { bioavailability: 1.0, onsetMinutes: 15, peakMinutes: 30, durationHours: 4 },
      SC: { bioavailability: 1.0, onsetMinutes: 15, peakMinutes: 30, durationHours: 4 },
    },
  },
  oxymorphone: {
    name: "Oxymorphone",
    mmeConversionFactor: 3,
    routes: {
      PO: { bioavailability: 0.1, onsetMinutes: 30, peakMinutes: 60, durationHours: 4 },
      "PO-ER": { bioavailability: 0.1, onsetMinutes: 60, peakMinutes: 180, durationHours: 12 },
      IV: { bioavailability: 1.0, onsetMinutes: 5, peakMinutes: 15, durationHours: 3 },
      IM: { bioavailability: 1.0, onsetMinutes: 10, peakMinutes: 30, durationHours: 4 },
      SC: { bioavailability: 1.0, onsetMinutes: 10, peakMinutes: 30, durationHours: 4 },
    },
  },
  methadone: {
    name: "Methadone",
    mmeConversionFactor: 8,
    routes: {
      PO: { bioavailability: 0.8, onsetMinutes: 30, peakMinutes: 180, durationHours: 24 },
      IV: { bioavailability: 1.0, onsetMinutes: 10, peakMinutes: 60, durationHours: 24 },
      IM: { bioavailability: 1.0, onsetMinutes: 15, peakMinutes: 90, durationHours: 24 },
    },
  },
  buprenorphine: {
    name: "Buprenorphine",
    mmeConversionFactor: 30,
    routes: {
      SL: { bioavailability: 0.5, onsetMinutes: 30, peakMinutes: 90, durationHours: 8 },
      IV: { bioavailability: 1.0, onsetMinutes: 5, peakMinutes: 15, durationHours: 6 },
      IM: { bioavailability: 1.0, onsetMinutes: 15, peakMinutes: 60, durationHours: 6 },
      Transdermal: { bioavailability: 0.15, onsetMinutes: 720, peakMinutes: 2880, durationHours: 168 },
    },
  },
  tramadol: {
    name: "Tramadol",
    mmeConversionFactor: 0.1,
    routes: {
      PO: { bioavailability: 0.75, onsetMinutes: 60, peakMinutes: 120, durationHours: 6 },
      "PO-ER": { bioavailability: 0.75, onsetMinutes: 120, peakMinutes: 240, durationHours: 24 },
      IV: { bioavailability: 1.0, onsetMinutes: 10, peakMinutes: 30, durationHours: 4 },
    },
  },
};

export interface ConversionResult {
  opioid: string;
  route: string;
  dose: number;
  mme: number;
  onset: string;
  peak: string;
  duration: string;
  durationHours: number;
}

export function calculateConversions(
  inputOpioid: string,
  inputRoute: string,
  inputDose: number
): ConversionResult[] {
  const results: ConversionResult[] = [];
  
  const sourceOpioid = opioids[inputOpioid];
  if (!sourceOpioid || !sourceOpioid.routes[inputRoute]) {
    return results;
  }

  const sourceRoute = sourceOpioid.routes[inputRoute];
  const sourceMme = inputDose * sourceOpioid.mmeConversionFactor * sourceRoute.bioavailability;

  // Calculate equivalent doses for all opioid/route combinations
  Object.entries(opioids).forEach(([opioidKey, opioidData]) => {
    Object.entries(opioidData.routes).forEach(([routeKey, routeData]) => {
      const equivalentDose = sourceMme / (opioidData.mmeConversionFactor * routeData.bioavailability);
      
      results.push({
        opioid: opioidData.name,
        route: routeKey,
        dose: Math.round(equivalentDose * 100) / 100,
        mme: Math.round(sourceMme * 100) / 100,
        onset: formatTime(routeData.onsetMinutes),
        peak: formatTime(routeData.peakMinutes),
        duration: formatDuration(routeData.durationHours),
        durationHours: routeData.durationHours,
      });
    });
  });

  // Sort by duration (longest to shortest)
  results.sort((a, b) => b.durationHours - a.durationHours);

  return results;
}

function formatTime(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  } else {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  }
}

function formatDuration(hours: number): string {
  if (hours < 1) {
    return `${hours * 60} min`;
  } else if (hours >= 24) {
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return remainingHours > 0 ? `${days}d ${remainingHours}h` : `${days}d`;
  } else {
    return `${hours}h`;
  }
}
