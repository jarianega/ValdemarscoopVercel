import { Item } from "../item";
import { ShoppingList } from "../shopping-list";
import { UnitType } from "../unit-type";
import { ShoppingListFactory } from "./shopping-list-factory";

export class ValdemarsroShoppingListFactory implements ShoppingListFactory {
    public createShoppingListWithItemsFromText(text: string) {
        const shoppingList = new ShoppingList();

        const lines = text.split("\n");

        let i = 0;
        while(i < lines.length) {
            let currentLine = lines[i];

            if (this.isUnitLine(currentLine)) {
                let nextLine = lines[i + 1];
                if (this.isItemLine(nextLine)) {
                    let unitLineWords = currentLine.split(" ");
                    let units = +(unitLineWords[0]);
                    let unitType = unitLineWords[1];

                    const item = new Item(nextLine);
                    item.setUnits(units);
                    item.setUnitType(unitType as UnitType);

                    shoppingList.addItem(item);
                }

                i+=2;
            } else {
                if(this.isItemLine(currentLine)){
                    const item = new Item(currentLine);
                    shoppingList.addItem(item);
                }

                i++;
            }
        }
        return shoppingList;
    }

    private isItemLine(line: string) {
        if(!line){
            return false;
        }

        const isFirstLetterLowerCase = line[0] === line[0].toLowerCase();

        return isFirstLetterLowerCase && !this.isUnitLine(line);
    }

    private isUnitLine(line: string) {
        if(!line){
            return false;
        }

        const words = line.split(" ");

        if (words.length != 2) {
            return false;
        }

        const isFirstWordNumericAmount = !isNaN(+words[0]);
        const isSencondWordUnitType = words[1] != null;

        return isFirstWordNumericAmount && isSencondWordUnitType;
    }
}
