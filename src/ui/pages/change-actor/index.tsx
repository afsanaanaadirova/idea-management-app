import ChangeActorVM from './ChangeActor.vm';
// import FilterButton from "@/ui/components/FilterButton";
// import { FilterSVG } from '@/data/assets/vectors'
// import { FieldErrors, useForm } from "react-hook-form";
// import Button from "@/ui/shared/Button";
// import { zodResolver } from '@hookform/resolvers/zod';
// import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
// import { FilterModel } from "@/app/entities/filter/models/filter.model";
// import { checkFormSchema } from "@/app/entities/filter/schemas/filter.schema";
import Button from "@/ui/shared/Button";

function ChangeActor() {

    const { handleSetCookie1, handleSetCookie2, handleSetCookie3, handleSetCookie4 } = ChangeActorVM();

    // const methods = useForm({
    //     resolver: zodResolver(checkFormSchema),
    //     defaultValues: {
    //         check: false
    //     }
    // })

    // const onError = (data: FieldErrors<{ check: boolean }>) => {
    //     console.error("error:", data);
    // };

    // const onSubmit = methods.handleSubmit((data) => {
    //     console.log("Form submitted with data:", data);
    //     // Handle form submission logic here
    // }, onError)

    // const handleReset = () => {
    //     methods.reset({
    //         tin: "",
    //         appealId: "",
    //         startDate: "",
    //         endDate: "",
    //     });

    //     const paramsNames = [
    //         "tin",
    //         "appealId",
    //         "startDate",
    //         "endDate",
    //     ]
    //     setSearchParams((params: URLSearchParams) => {
    //         const newParams = new URLSearchParams(params);
    //         paramsNames.forEach((paramName) => newParams.delete(paramName))
    //         return newParams;
    //     });

    // }


    // const handleFilter = methods.handleSubmit((data: FilterModel) => {
    //     const filterParams: Record<string, string> = {};
    //     console.log('data', data)
    //     for (const key in data) {
    //         const value = data[key as keyof FilterModel];
    //         if (value) {
    //             filterParams[key] = String(value);
    //         }
    //     }

    //     setSearchParams((params) => {
    //         const newParams = new URLSearchParams({ ...params, ...filterParams });
    //         return newParams;
    //     });
    // }, onError);




    return (
        <div className="min-h-screen p-4">
            <h1 className="text-2xl text-amber-200 font-bold mb-4">Appeals Page</h1>

            <div className="flex gap-5">
                <h1 className="text-64px500">Actor type :</h1>
                <Button
                    className="h-20 w-100 bg-red-500 text-40px500 cursor-pointer"
                    onClick={handleSetCookie1}>
                    1 leader
                </Button>
                <Button
                    className="h-20 w-100 bg-green-500 text-40px500 cursor-pointer"
                    onClick={handleSetCookie2}>
                    2 operator
                </Button>
                <Button
                    className="h-20 w-100 bg-blue-500 text-40px500 cursor-pointer"
                    onClick={handleSetCookie3}>
                    3 admin
                </Button>
                <Button
                    className="h-20 w-100 bg-purple-500 text-40px500 cursor-pointer"
                    onClick={handleSetCookie4}>
                    4 approver
                </Button>
            </div>
            {/* <Form methods={methods} onSubmit={handleFilter}>
                <FilterButton
                    buttons={
                        <div className='flex justify-between gap-3 items-center'>
                            <Button
                                onClick={handleReset}
                                type='button'
                                className='text-18px600 cursor-pointer'
                                variant={ButtonVariantsEnum.FILLED_GRAY}
                            >
                                Təmizlə
                            </Button>
                            <Button
                                type='submit'
                                className='text-18px600 cursor-pointer'
                                variant={ButtonVariantsEnum.FILLED}
                            >
                                Tətbiq et
                            </Button>
                        </div>}
                    panelClassName={`mt-2 p-4 text-15px400 right border`}
                    button={
                        <div className='flex shrink-0 items-center justify-center gap-3 px-4 text-16px600'>
                            <FilterSVG className='text-gray-800' /> <span className='text-16px600'>Filtrlər</span>
                        </div>
                    }
                    buttonClassName="bg-white h-12 rounded-[10px] border border-gray-300 text-15px500 w-36"
                    fields={[
                        {
                            type: "group",
                            fields: [
                                { inputType: "input", name: "tin", label: "TIN", placeholder: "TIN" },
                                { inputType: "input", name: "appealId", label: "Müraciət ID", placeholder: "Müraciət ID" }
                            ]
                        },
                        {
                            inputType: "input",
                            name: "permit",
                            label: "İcazələr",
                            placeholder: "İcazələr"
                        },
                        {
                            inputType: "select",
                            name: "permitYear",
                            label: "İl",
                            data: [
                                { id: 1, name: "2025" },
                                { id: 2, name: "2024" }
                            ],
                            onChange: (val) => console.log(val, "Year changed")
                        },
                        {
                            type: "group",
                            groupName: "Tarixlər",
                            fields: [
                                { inputType: "date", name: "startDate", placeholder: "Başlanğıc tarix", onChange: (val) => console.log('val tsx', val) },
                                { inputType: "date", name: "endDate", placeholder: "Son tarix" }
                            ]
                        }
                    ]}
                />
            </Form> */}

            {/* <Form methods={methods} onSubmit={onSubmit}>

                <Checkbox onChange={(val) => console.log(val)} name="check" />
                <Button>Done</Button>
            </Form>


            <div className="mt-4">
                <TableContainer
                    trClassname="border-gray-300 bg-white"
                    headClassname="bg-gray-50 border-0"
                    title={
                        <div className="flex items-center gap-4">
                            <p className="text-20px700 text-gray-900">Məxaric</p>
                            <p className="text-12px500 w-8 h-[22px] rounded-2xl bg-primary-50 text-primary-600 border border-primary-200 flex justify-center items-center">{bodyData.length}</p>
                        </div>
                    }
                    headData={headData}
                    state={bodyData.length ? RequestStateEnum.SUCCESS : RequestStateEnum.EMPTY}
                    bodyData={bodyData || []}
                    pagination={{
                        total: bodyData.length ?? 0,
                        perPage: bodyData.length / 5,
                    }}
                    showRange={true}
                />
            </div> */}
        </div>
    )
}

export default ChangeActor