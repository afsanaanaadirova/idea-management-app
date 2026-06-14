import { TableHeaderType } from '@/ui/shared/CustomTable';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { IdeasTableHeaderType } from './ideas_container.type';
import Button from '@/ui/shared/Button';
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum';
import { PermitEye } from '@/data/assets/vectors';
import StarRating from '@/ui/shared/StarRating';
import { StatusPill } from '@/ui/components/StatusPill';
import { AppealsStatusEnum } from '@/data/enum/appeals_status.enum';
import { useGetAllIdeas } from '@/app/entities/ideas/api/get_all_ideas_api';
import { useHeaderContent } from '@/app/hooks/userHeaderContent';
import { useMemo } from 'react';

function IdeasContainerVM() {
  useHeaderContent({
    title: "İdeyalar",
  });

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const queryString = useMemo(() => {
    return searchParams.toString() ? "?" + searchParams.toString() : "";
  }, [searchParams.toString()]);

  const { data: ideasResponse, isFetching = true } = useGetAllIdeas(queryString);

  const headData: TableHeaderType<IdeasTableHeaderType>[] = [

    {
      id: 1,
      name: "# ID",
      className: "text-12px600 text-gray-600 w-[60px] text-center",
      render: (row) => (
        <div>
          <p className="text-14px500 text-gray-900">{row.id}</p>
        </div>
      ),
    },
    {
      id: 2,
      name: "Qurumun adı",
      className: "text-12px600 text-gray-600 w-[100px]",
      render: (row) => (
        <div>
          <p className="text-14px500 text-gray-900">{row.organizationName}</p>
        </div>
      ),
    },
    {
      id: 3,
      name: 'Mövzu',
      className: "text-12px600 text-gray-600 w-[130px]",
      render: (row) => (
        <div>
          <p className="text-14px500 text-gray-900">{row.topic}</p>
        </div>
      ),
    },
    {
      id: 4,
      name: "Ad Soyad",
      className: "text-12px600 text-gray-600 w-[90px]",
      render: (row) => (
        <div>
          <p className="text-14px500 text-gray-900">{row.fullname}</p>
        </div>
      ),
    },
    {
      id: 5,
      name: "Qiymətləndirmə",
      className: "text-12px600 text-gray-600 w-[120px]",
      render: (row, index) => (
        <div key={index} className="flex items-center gap-1">
          <StarRating
            value={Number(row.rate) || 0}
            readOnly={true}
            starSize={6}
            className="text-gray-950"
          />
          <p className="text-12px500 text-gray-600 opacity-50">({Number(row.rate).toFixed(1)})</p>
        </div>
      ),
    },
    {
      id: 6,
      name: "Müraciət tarixi",
      className: "text-12px600 text-gray-600 w-[80px]",
      render: (row) => (
        <div className="flex flex-col items-start">
          <p className="text-14px500 text-gray-900">
            {row.appliedDate}
          </p>
          <p className='text-gray-500 text-12px400'>
            {row.appliedTime}
          </p>
        </div>
      ),
    },
    {
      id: 7,
      name: "Status",
      className: "text-12px600 text-gray-600 text-center w-[100px]",
      render: (row) => (
        <div className="flex justify-center">
          <StatusPill status={row?.statusId as AppealsStatusEnum} />
        </div>
      ),
    },
    {
      id: 8,
      name: "Ətraflı",
      className: "w-[50px]",
      render: (row) => (
        <div className="flex justify-center">
          <Button className="size-9 p-0 rounded-lg cursor-pointer hover:bg-gray-100 border border-gray-200" variant={ButtonVariantsEnum.EMPTY} onClick={() => navigate(`/ideas/${row.id}`)}><PermitEye className="text-gray-950 size-5" /></Button>
        </div>
      ),
    },
  ];

  return { ideasResponse, headData, navigate, isFetching }
}

export default IdeasContainerVM