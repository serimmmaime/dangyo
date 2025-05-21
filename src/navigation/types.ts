export type ReportStackParamList = {
    GlucoseReportPage: undefined;
    DietReportPage: undefined;
    TestPage: undefined;
    MealDetailPage: {
      type: string;
      date: string;
      time: string;
      before: number;
      peak: number;
      after: number;
      peakDiff: number;
      mealImage: string;
      menu: string;
      kcal: number;
      unit: string;
      nutrients: { label: string; value: number; unit: string }[];
    };
  };