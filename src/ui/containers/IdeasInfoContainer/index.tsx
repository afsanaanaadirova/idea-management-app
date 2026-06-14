import React from 'react';
import Accordion from '@/ui/shared/Accordion';
import { ChevronDown, DownloadIcon } from '@/data/assets/vectors';
import { IdeasInfoContainerProps } from './ideas_info_container.type';
import Button from '@/ui/shared/Button';
import downloadFile from '@/data/utils/downloadFile';

const IdeasInfoContainer: React.FC<IdeasInfoContainerProps> = ({ data }) => {
    return (
        <Accordion
            className="p-0"
            accordionButton={(open) => (
                <div
                    className={`mx-auto mt-14 bg-gray-50 p-6 w-full flex justify-between items-center cursor-pointer ${open ? 'rounded-t-2xl' : 'rounded-2xl'
                        }`}
                >
                    <p className="text-20px600 text-gray-800">İdeya məlumatları</p>
                    <ChevronDown
                        className={`transition-transform duration-300 ${open ? 'rotate-180' : ''
                            }`}
                    />
                </div>
            )}
        >
            <div className="flex flex-col gap-8 p-6 rounded-b-2xl bg-gray-50">
                <div className="flex flex-col gap-2">
                    <p className="text-16px600 text-gray-800">Qeyd</p>
                    <p className="text-14px500 text-gray-600 leading-5">
                        {data?.text}
                    </p>
                </div>

                <div className="flex flex-col gap-4">
                    <p className="text-16px600 text-gray-800">Sənədlər</p>
                    {data?.ideaFiles && data.ideaFiles.length > 0 ? (
                        <div className="flex flex-col gap-3">
                            {data.ideaFiles.map((file) => (
                                <div key={file.id} className="flex justify-between items-center">
                                    <p className="text-16px400 text-gray-500">{file.name}</p>
                                    <Button
                                        className="w-31 h-9 bg-blue-600 text-white! text-14px600 flex gap-2 rounded-lg"
                                        type="button"
                                        onClick={() => downloadFile(file.fileUrl, file.name, file.token)}
                                    >
                                        Yüklə <DownloadIcon />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">Sənəd yoxdur</p>
                    )}

                </div>
            </div>
        </Accordion>
    );
};

export default IdeasInfoContainer;
