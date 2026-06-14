import { RequestStateEnum } from "@/data/enum/request_state.enum"
import Button from "@/ui/shared/Button"
import { FindSVG } from "@/data/assets/vectors"
import { Tree } from "@/ui/shared/Tree"
import SelectStructureVM from "./select_structure.vm"

const SelectStructure = () => {
    const { treeData, renderNode } = SelectStructureVM()
    return (
        <div className="h-fit border rounded-xl border-gray-200 p-4">
            <Tree
                data={treeData}
                state={RequestStateEnum.SUCCESS}
                render={renderNode}
                className="max-w-md w-[392px]"
            />
            <Button className="bg-blue-50 text-blue-600 border-none"><FindSVG className="text-blue-600" />Axtar</Button>
        </div>
    )
}

export default SelectStructure
