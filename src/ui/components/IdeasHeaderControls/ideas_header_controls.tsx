import Form from "@/ui/shared/Form";
import { ButtonVariantsEnum } from "@/data/enum/button_variants.enum";
import { FilterSVG, ParagraphSVG } from "@/data/assets/vectors";
import FilterButton from "@/ui/components/FilterButton";
import Button from "@/ui/shared/Button";
import IdeasHeaderControlsVM from "./ideas_header_controls.vm";
import { ActorTypeEnum } from "@/data/enum/actor_type.enum";

const IdeasHeaderControls = () => {
  const { methods, handleReset, handleFilter, methodsCriterias, appealStatuses, handleFilterCriterias, handleResetCriterias, fields, organizations, actorTypeId } = IdeasHeaderControlsVM();
  return (
    <div className="flex gap-3 items-center">
      <Form methods={methods}>
        <FilterButton
          buttons={({ close }) => (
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
                onClick={methods.handleSubmit(() => {
                  handleFilter();
                  close();
                })}
                type='submit'
                className='text-18px600 cursor-pointer'
                variant={ButtonVariantsEnum.FILLED}
              >
                Tətbiq et
              </Button>
            </div>
          )}
          panelClassName={`min-w-140 mt-4 p-6 bg-white text-15px400 border rounded-3xl -left-15 transform translate-x-15`}
          button={
            <div className='flex shrink-0 items-center justify-center gap-3 px-4 text-16px600'>
              <FilterSVG className='text-gray-800' />
              <span className='text-16px600'>Filtrlər</span>
            </div>
          }
          buttonClassName="bg-white h-12 rounded-[10px] border border-gray-300 text-15px500 w-36"
          fields={[
            {
              type: "group",
              fields: [
                { inputType: "input", name: "name", label: "Ad", placeholder: "Daxil edin..." },
                { inputType: "input", name: "surname", label: "Soyad", placeholder: "Daxil edin..." }
              ]
            },
            {
              type: "group",
              fields: [
                { inputType: "input", name: "email", label: "Email", placeholder: "Daxil edin..." },
                { inputType: "date", name: "appliedDate", label: "Müraciət tarixi", placeholder: "dd/mm/yyyy" }
              ]
            },
            {
              type: "group",
              fields: [
                { inputType: "select", name: "organization", label: "Qurum", placeholder: "Seçin...", data: organizations },
                { inputType: "select", name: "appealStatus", label: "Status", placeholder: "Seçin...", data: appealStatuses },
              ]
            },
          ]}
        />
      </Form>
      {actorTypeId !== ActorTypeEnum.OPERATOR && (
        <Form methods={methodsCriterias}>
          <FilterButton
            buttons={({ close }) => (
              <div className='flex justify-between gap-3 items-center'>
                <Button
                  onClick={handleResetCriterias}
                  type='button'
                  className='text-18px600 cursor-pointer'
                  variant={ButtonVariantsEnum.FILLED_GRAY}
                >
                  Təmizlə
                </Button>
                <Button
                  onClick={methods.handleSubmit(() => {
                    handleFilterCriterias();
                    close();
                  })}
                  type='submit'
                  className='text-18px600 cursor-pointer'
                  variant={ButtonVariantsEnum.FILLED}
                >
                  Tətbiq et
                </Button>
              </div>
            )}
            titleText="Göstər/Gizlət"
            titleClassName="text-20px600"
            panelClassName={`min-w-104 p-4 bg-white mt-4 box-border text-15px400 border rounded-3xl left-0 right-1 transform translate-x-0`}
            button={
              <div className='flex items-center justify-center gap-3 px-4.5 py-3 text-16px600'>
                <span className='text-16px600'>Kriteriyalar</span><ParagraphSVG className='text-gray-800 shrink-0' />
              </div>
            }
            buttonClassName="bg-white h-12 rounded-[10px] border border-gray-300 text-15px500 w-36"
            fields={fields}
          />
        </Form>
      )}
    </div>
  );
};

export default IdeasHeaderControls;