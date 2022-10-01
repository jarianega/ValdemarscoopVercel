import { ShoppingList } from "../shopping-list";

export interface ShoppingListFactory {
    createShoppingListWithItemsFromText(text: string): ShoppingList;
}

export type SourceType = "Valdemarsro"