import { TableContainer } from "@/ui/shared/CustomTable";
import UsersTreeTableVM from "./users_tree_table.vm";
import Input from "@/ui/shared/Input";
import Select from "@/ui/shared/Select";
import { FindSVG, PermitNoResults, Plus } from "@/data/assets/vectors";
import PermissionPanel from "../PermissionPanel";
import Button from "@/ui/shared/Button";
import { ModalTypeEnum } from "@/data/enum/modal_type.enum";
import { setModal } from "@/app/store/modalSlice";
import TableSkeleton from "./table_skeleton";

const UsersTreeTable = ({ userId, setUserId }: any) => {
  const {
    headData,
    data,
    open,
    setOpen,
    searchParams,
    setSearchParams,
    selectedOption,
    setSelectedOption,
    dispatch,
    STATUS_MAP,
    isLoading,
  } = UsersTreeTableVM({ userId, setUserId });
  const users = data?.users ?? [];
  return (
    <>
      <div className="w-full">
        <div className="flex gap-x-3 pb-6 items-center">
          <Input
            name="search"
            label="Axtarış"
            className="w-[320px]"
            inputWrapperClassname="h-12"
            leading={<FindSVG className="text-gray-500" />}
            isDebounce
            onDebounce={(val) => {
              setSearchParams((params) => {
                const newParams = new URLSearchParams(params);
                val
                  ? newParams.set("name", val.toString())
                  : newParams.delete("name");
                return newParams;
              });
            }}
          />
          <Select
            fullValue
            name="StatusType"
            hasReset={false}
            className="flex-1"
            buttonClassname="h-12 transition-all duration-300"
            value={selectedOption?.id}
            data={[
              { id: 1, name: "Hamısı" },
              { id: 2, name: "Aktiv" },
              { id: 3, name: "Deaktiv" },
            ]}
            onChange={(selected: { id: number; name: string }) => {
              const newParams = new URLSearchParams(searchParams);
              const statusValue = STATUS_MAP[selected.id];

              if (statusValue !== null && statusValue !== undefined) {
                newParams.set("Status", statusValue);
              } else {
                newParams.delete("Status");
              }

              setSearchParams(newParams);
              setSelectedOption(selected);
            }}
          />
          <Button
            className="bg-gray-900 text-white flex-2 h-12 max-w-[202px]"
            onClick={() => {
              dispatch(
                setModal({
                  isOpen: true,
                  type: ModalTypeEnum.ADD_USER_MODAL,
                  className: "",
                })
              )
            }
            }
          >
            İstifadəçi əlavə et <Plus fill="white" />
          </Button>
        </div>
        <div className="relative">
          {isLoading ? (
            <TableSkeleton />
          ) : users?.length > 0 ? (
            <TableContainer
              trClassname="border-gray-300 bg-white"
              headClassname="bg-gray-50 border-0"
              headData={headData}
              bodyData={data?.users || []}
              pagination={{
                total: data?.totalCount ?? 0,
                perPage: data?.pageSize ?? 10,
              }}
            />
          ) : (
            <div className="flex flex-col gap-5 items-center justify-center text-center py-6 text-gray-500 mt-20 w-full">
              <PermitNoResults className="w-54 h-42" />
              <p className="text-24px500 text-gray-700">Daxil edilmiş məlumat tapılmadı</p>
            </div>
          )}
        </div>
      </div>
      <PermissionPanel open={open} setOpen={setOpen} userId={userId} />
    </>
  );
};

export default UsersTreeTable;
