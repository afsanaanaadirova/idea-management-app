export type StructureObjType = {
    id: number | string;
    name: string;
    parentId: number | null;
    childrens: StructureObjType[];
}


export type StructuresModel = StructureObjType[];

