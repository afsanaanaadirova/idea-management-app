import PieBar from "@/ui/components/PieBar";
import ReportsContainerVM from "./reports_container.vm";
import AdjustmentsRatingTable from "../AdjustmentsRatingTable";

const ReportsContainer = () => {
  const { topOrganisation,setMonth,datas,handleExport,exportTopOrganinFetch } = ReportsContainerVM();

  return (
    <div>
      <div className="flex">
        <PieBar
          className="border-gray-200 "
          isLoading={false}
          data={topOrganisation?.data ?? []}
          count={topOrganisation?.data?.length ?? 0}
          setMonth={setMonth}
          datas={datas}
          title={"Qurumlar"}
          onSelect={() => {}}
          regionIdStart={6}
          handleExport={handleExport}
          exportTopOrganinFetch={exportTopOrganinFetch}
        />
      </div>
      <div className="pt-8">
        {" "}
        <AdjustmentsRatingTable />
      </div>
    </div>
  );
};

export default ReportsContainer;
