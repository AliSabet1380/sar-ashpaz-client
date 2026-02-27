import { RecipeDetail } from "@/features/recipe-detail";

interface RecipeDetailPageProps {
  params: Promise<{ id: string }>;
}

const RecipeDetailPage = async ({ params }: RecipeDetailPageProps) => {
  const { id } = await params;
  return <RecipeDetail recipeId={id} />;
};

export default RecipeDetailPage;
