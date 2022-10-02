import { UnitType } from "./unit-type";

export class Item {
    public name: string;
    public units?: number;
    public unitType?: UnitType;

    public constructor(name: string){
        this.name = name;
    }

    public toString() {
        return `${this.units} ${this.unitType} ${this.name}`
    }
}
