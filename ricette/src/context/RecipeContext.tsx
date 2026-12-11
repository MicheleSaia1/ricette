// sistema di gestione dello stato globale
import { createContext, use, useState, type ReactNode } from "react";
import type { Recipe } from "../types/recipe";

// questa pagina serve a gestire la memoria dell'applicazione, dedicata alla lista delle ricette 


type RecipeContextType={
    RecipeList: Recipe[];
    addToWeek: (recipe:Recipe)=> void;
    removeFromWeek: (id: string) => void;
    updateWeekRecipe: (updated: Recipe) => void;
    isInWeek: (id: string) => boolean;
    totalRecipes: number;
    totalMinutes: number;
    };

    // contenitore default quando ancora non vengono inseritri i dati
const WeekContext = createContext<WeekContextType | undefined>(undefined);




