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

    public toString() {
        return `${this.units} ${this.unitType} ${this.name}`
    }
}
