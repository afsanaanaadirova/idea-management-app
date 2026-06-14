import { useExportTopOrganisationService } from "@/app/entities/report/api/export_top_organisation.api";
import { useTopOrganisation } from "@/app/entities/report/api/top_organisation.api";
import { useHeaderContent } from "@/app/hooks/userHeaderContent";
import { useState } from "react";

const datas = [
    {
        id: 1,
        name: "1 ay",
        count: 1
    },
    {
        id: 2,
        name: "3 ay",
        count: 3
    },
    {
        id: 3,
        name: "6 ay",
        count: 6
    },
    {
        id: 4,
        name: "12 ay",
        count: 12
    }
]
const ReportsContainerVM = () => {
    useHeaderContent({
        title: "Hesabatlar",
    });
    const [month, setMonth] = useState(datas[0].count)
    const topOrganisation = useTopOrganisation(`?month=${month}`)
    const { refetch, isFetching: exportTopOrganinFetch } = useExportTopOrganisationService(`?month=${month}`, {
        enabled: false
    });
    const handleExport = async () => {
        const { data: model } = await refetch();

        if (model?.blobUrl) {
            const link = document.createElement('a');
            link.href = model.blobUrl;
            link.download = model.fileName;
            document.body.appendChild(link);
            link.click();

            setTimeout(() => {
                document.body.removeChild(link);
                window.URL.revokeObjectURL(model.blobUrl);
            }, 100);
        }
    };
    return { topOrganisation, setMonth, datas, handleExport, exportTopOrganinFetch }
}

export default ReportsContainerVM