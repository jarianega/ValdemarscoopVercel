import { UnitType } from "./unit-type";

export class Item {
    private name: string;
    private units?: number;
    private unitType?: UnitType;

    public constructor(name: string){
        this.name = name;
    }

    public setUnits(units: number) {
        this.units = units;
    }

    public setUnitType(unitType: UnitType) {
        this.unitType = unitType;
    }

    public getName(): string {
        return this.name;
    }

    public getUnits(): number | undefined {
        return this.units;
    }

    public getUnitType(): UnitType | undefined {
        return this.unitType;
    }

    public convertUnitTypeToString(): string | null {
        if(this.unitType == UnitType.GRAMS){
            return "g";
        }

        if(this.unitType == UnitType.KILOGRAMS){
            return "kg";
        }

        if(this.unitType == UnitType.MILLILITERS) {
            return "ml";
        }

        if(this.unitType == UnitType.CENTILITERS) {
            return "cl";
        }

        if(this.unitType == UnitType.DECILITERS) {
            return "dl";
        }

        if(this.unitType == UnitType.LITERS) {
            return "l";
        }

        if(this.unitType == UnitType.PIECES) {
            return "stk";
        }

        if(this.unitType == UnitType.CANS) {
            return this.units == 1 ? "dåse" : "dåser";
        }

        return null;
    }
}
