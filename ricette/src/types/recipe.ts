export type Difficulty ="Easy"|"Medium"|"Hard"

export interface Category{
    id:string,
    name: string,
}

export interface Recipe{
    id:string,
    title: string,
    minutes: number,
    servings: number,
    difficulty: Difficulty,
    vegetarian: boolean;
    categoryId: string;

}

