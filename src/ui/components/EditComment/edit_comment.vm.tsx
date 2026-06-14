import { useState } from 'react'

function EditCommentVM() {
    const [visibleEdit, setVisibleEdit] = useState(false);

    return {
        visibleEdit,
        setVisibleEdit
    }
}

export default EditCommentVM