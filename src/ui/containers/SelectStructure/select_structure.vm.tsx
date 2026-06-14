
const SelectStructureVM = () => {
    const treeData = [
        {
            id: "1",
            name: "Azərbaycan Respublikası Nəqliyyat, Rabitə və Yüksək Texnologiyalar Nazirliyi",
            children: [
                {
                    id: "1-1",
                    name: "Departament 1",
                    children: [
                        { id: "1-1-1", name: "t" },
                        { id: "1-1-2", name: "t" },
                    ],
                },
                {
                    id: "1-2",
                    name: "Sərnişin Daşımaları Departamenti",
                    children: [
                        { id: "1-2-1", name: "t" },
                        { id: "1-2-2", name: "t" },
                    ],
                },
                {
                    id: "1-3",
                    name: "İnformasiya Təhlükəsizliyi üzrə Koordinasiya Komissiyası",
                    children: [
                        {
                            id: "1-3-1",
                            name:
                                "Fərqlənmə Nişanlarının Rəsmiləşdirilməsi və Texniki xidmətlərin təşkili departamenti",
                            children: [
                                { id: "1-3-1-1", name: "Sərnişin Daşımaları Departamenti" },
                                { id: "1-3-1-2", name: "Maliyyə Nazirliyi" },
                            ],
                        },
                    ],
                },
                {
                    id: "1-4",
                    name: "Departament 2",
                    children: [
                        { id: "1-4-1", name: "t" },
                        { id: "1-4-2", name: "t" },
                    ],
                },
            ],
        },
    ];

    const renderNode = (node: { id: string; name: string }) => (
        <span className="text-sm">{node.name}</span>
    );
    return { treeData, renderNode }
}

export default SelectStructureVM
