import { GroupField, SingleField } from './filter_button.type';


const FilterButtonVM = () => {

  const isGroupField = (
    field: SingleField | GroupField
  ): field is GroupField => {
    return (field as GroupField).type === 'group';
  };

  return {
    isGroupField
  }

}

export default FilterButtonVM
