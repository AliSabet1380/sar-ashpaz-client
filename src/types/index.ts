export enum Role {
  ADMIN = "ADMIN",
  USER = "USER",
}

export enum MeasurementUnit {
  METRIC = "METRIC",
  IMPERIAL = "IMPERIAL",
}

export enum MealType {
  BREAKFAST = "BREAKFAST",
  LUNCH = "LUNCH",
  DINNER = "DINNER",
  SNACK = "SNACK",
}

export enum Difficulty {
  EASY = "EASY",
  MEDIUM = "MEDIUM",
  HARD = "HARD",
}

export enum NotificationType {
  SYSTEM = "SYSTEM",
  EVENT = "EVENT",
  ALERT = "ALERT",
  WARNING = "WARNING",
  INFO = "INFO",
  PRIVATE = "PRIVATE",
  GIFT = "GIFT",
  CUSTOM = "CUSTOM",
}

export interface User {
  id: string;
  username: string;
  password: string;
  createdAt: string;
  updatedAt: string;
  avatar: string;
  role: Role;
  preferences?: UserPreferences | null;
  pantryItems?: PantryItem[];
  pantryCategories?: PantryCategory[];
  recipes?: Recipe[];
  mealPlanEntries?: MealPlanEntry[];
  shoppingLists?: ShoppingList[];
  notifications?: Notification[];
  tokens?: Token[];
}

export interface Token {
  id: string;
  userId: string;
  user?: User;
  token: string;
  expiresAt: string;
  revoked: boolean;
  revokedAt: string | null;
  createdAt: string;
}

export interface UserPreferences {
  id: string;
  userId: string;
  user?: User;
  dietaryPreferences: string[];
  allergies: string[];
  preferredCuisines: string[];
  defaultServing: number;
  measurementUnit: MeasurementUnit;
  createdAt: string;
  updatedAt: string;
}

export interface PantryCategory {
  id: string;
  userId: string;
  user?: User;
  name: string;
  sortOrder: number;
  pantryItems?: PantryItem[];
  createdAt: string;
  updatedAt: string;
}

export interface PantryItem {
  id: string;
  userId: string;
  user?: User;
  name: string;
  quantity: number;
  unit: string;
  categoryId: string | null;
  category?: PantryCategory | null;
  expiryDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Recipe {
  id: string;
  userId: string;
  user?: User;
  title: string;
  description: string | null;
  instructions: unknown;
  servings: number;
  prepTimeMinutes: number | null;
  cookTimeMinutes: number | null;
  imageUrl: string | null;
  sourceUrl: string | null;
  tags: string[];
  difficulty: Difficulty | null;
  notes: string | null;
  ingredients?: RecipeIngredient[];
  nutrition?: RecipeNutrition | null;
  mealPlanEntries?: MealPlanEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface RecipeNutrition {
  id: string;
  recipeId: string;
  recipe?: Recipe;
  calories: number | null;
  protein: number | null;
  totalFat: number | null;
  saturatedFat: number | null;
  carbs: number | null;
  fiber: number | null;
  sugar: number | null;
  sodium: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface RecipeIngredient {
  id: string;
  recipeId: string;
  recipe?: Recipe;
  name: string;
  quantity: number;
  unit: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface MealPlanEntry {
  id: string;
  userId: string;
  user?: User;
  date: string;
  mealType: MealType;
  recipeId: string | null;
  recipe?: Recipe | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ShoppingList {
  id: string;
  userId: string;
  user?: User;
  name: string;
  items?: ShoppingListItem[];
  createdAt: string;
  updatedAt: string;
}

export interface ShoppingListItem {
  id: string;
  shoppingListId: string;
  shoppingList?: ShoppingList;
  name: string;
  quantity: number;
  unit: string | null;
  checked: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  title: string;
  type: NotificationType;
  description: string | null;
  read: boolean;
  readAt: string | null;
  userId: string;
  user?: User;
  createdAt: string;
  deletedAt: string | null;
}
