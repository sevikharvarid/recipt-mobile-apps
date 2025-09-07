export interface User {
    id?: string;
    name: string;
    email: string;
    password: string,
    confirm_password?: string,
    image_url?: string,
    created_at?: Date
    recipe_progresses?: RecipeProgress[]
}

export interface Recipe {
    id?: string;
    flag_key?: string;
    name?: string;
    steps?: RecipeStep[]
    ingredients?: RecipeIngredient[]
    thumbnail_url?: string;
    recipe_progress?: RecipeProgress
    cook_time?: string
}

export interface RecipeStep {
    id?: string;
    step: string;
    image_url?: string;
}

export interface RecipeIngredient {
    id?: string;
    ingredient: string;
}

export interface RecipeProgress {
    id?: string;
    user_id?: string;
    recipe_id?: string;
    percentage: number;
    latest_step?: number;
    status?: RecipeStatus
}

export type Store = {
    id?:        string;
    name?:      string;
    address?:   string;
    latitude?:  number;
    longitude?: number;
}

export type RecipeStatus = 'Belum Dimulai' | 'Sedang Dimasak' | 'Selesai'