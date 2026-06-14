import Input from '@/ui/shared/Input'
import Select from '@/ui/shared/Select'
import Popover from '@/ui/shared/Popover'
import FilterButtonVM from './filter_button.vm'
import { Props, SelectDataType, SingleField } from './filter_button.type'
import { twMerge } from 'tailwind-merge'
import DatePicker from '@/ui/shared/DatePicker'
import Button from '@/ui/shared/Button'
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum'
import { XSVG } from '@/data/assets/vectors'
import Checkbox from '@/ui/shared/Checkbox'

const FilterButton = ({ button, fields, titleClassName, titleText, buttonClassName, panelClassName, buttons }: Props) => {
    const { isGroupField } = FilterButtonVM()

    const renderField = (field: SingleField) => {

        switch (field.inputType) {
            case 'input':
                return (
                    <Input
                        name={field.name}
                        placeholder={field.placeholder || ''}
                        onChange={(val) => field.onChange?.(val)}
                    />
                )
            case 'select':
                return (
                    <Select
                        placeholder={field.placeholder || ''}
                        name={field.name}
                        data={field.data || []}
                        labelClassname='text-gray-400'
                        buttonClassname='rounded-2xl border-gray-200'
                        onChange={(val: SelectDataType) => field.onChange?.(val)}
                    />
                )
            case 'date':
                return (
                    <DatePicker
                        name={field.name}
                        className="rounded-2xl border border-gray-200 bg-transparent"
                        setValue={(val) => field.onChange?.(val)}
                        placeholder={field.placeholder || ''}
                    />
                )
            case 'checkbox':
                return (
                    <Checkbox
                        name={field.name}
                        value={field.value}
                        className='size-4!'
                        checked={field.checked}
                        onChange={(val) => field.onChange?.(val)}
                        label={field.label || field.placeholder || ''}
                        labelClassName='!text-14px500'
                    />
                )
            default:
                return null
        }
    }

    return (
        <Popover
            panelClassName={twMerge(panelClassName)}
            popoverClassName={twMerge(buttonClassName)}
            button={button}
        >
            {({ close }) => (
                <div className='w-full'>
                    <div className='flex items-center justify-between'>
                        <h1 className={twMerge('text-24px600', titleClassName)}>{titleText || 'Filtrlər'}</h1>
                        <Button variant={ButtonVariantsEnum.EMPTY}
                            onClick={close}
                            className='text-14px400 text-gray-950 border border-gray-200 hover:text-gray-700 w-9 h-9 cursor-pointer rounded-lg'
                        >
                            <XSVG className='shrink-0' />
                        </Button>
                    </div>

                    {fields.map((item, index) => {
                        if (isGroupField(item)) {
                            return (
                                <div key={index} className='flex flex-col gap-3 mt-6'>
                                    {item.groupName && (
                                        <div className="text-14px400">{item.groupName}</div>
                                    )}
                                    <div className="flex gap-4">
                                        {item.fields.map((f, fieldIndex) => (
                                            <div
                                                key={`${f.name}-${"value" in f && f.value !== undefined ? f.value : fieldIndex}`}
                                                className='flex-1'
                                            >
                                                {f.inputType !== 'checkbox' && f.label && (
                                                    <label htmlFor={f.name} className='block mb-2 text-14px400'>
                                                        {f.label}
                                                    </label>
                                                )}
                                                {renderField(f)}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )
                        }

                        return (
                            <div className='mt-6' key={item.name}>
                                {item.inputType !== 'checkbox' && item.label && (
                                    <label htmlFor={item.name} className='block mb-2 text-14px400'>
                                        {item.label}
                                    </label>
                                )}
                                {renderField(item)}
                            </div>
                        )
                    })}

                    <div className='mt-6'>
                        {typeof buttons === 'function' ? buttons({ close }) : buttons}
                    </div>
                </div>
            )}
        </Popover>

    )
}
export default FilterButton
