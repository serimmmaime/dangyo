export type RegisterStackParamList = {
  RegisterMain: { selectedImage?: string | string[] };
  GalleryPage: undefined;
  FoodAnalyzeLoadingPage: { imageUri: string | string[] };
  FoodAnalyzeResultPage: { imageUri: string | string[]; result: any };
  RecordCompletePage: undefined;
}; 