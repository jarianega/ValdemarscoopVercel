import { Item } from "./item";

export class ShoppingList {
    private items: Item[] = [];

    public getItems(): Item[] {
        return [...this.items];
    }

    public addItem(item: Item){
        this.items.push(item);
    }

    public removeItem(item: Item){
        this.items.splice(this.items.indexOf(item));
    }
}