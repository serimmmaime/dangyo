export type RegisterStackParamList = {
  RegisterMain: { selectedImage?: string };
  GalleryPage: undefined;
  FoodAnalyzeLoadingPage: { imageUri: string };
  FoodAnalyzeResultPage: { imageUri: string; result: any };
  RecordCompletePage: undefined;
}; 