import { IdeasTableFilterSchema } from '@/app/entities/filter/schemas/filter.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors, useForm } from 'react-hook-form';
import { FieldType } from './ideas_header_controls.type';
import { IdeasFilterModel } from '@/app/entities/filter/models/filter.model';
import { IdeasTableCriteriaSchema } from '@/app/entities/filter/schemas/criteria.schema';
import { useCriterions } from '@/app/entities/criterions/api/criterionsApi';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useOrganisations } from '@/app/entities/dropdowns/api/organisations.api';
import { useAppealStatuses } from '@/app/entities/dropdowns/api/appealStatuses.api';
import { formatDateForBackend } from '@/data/utils/formatDateForBackend';
import { getCookie } from '@/app/utils/cookies';
import { formatDate } from '@/data/utils/dateFormatter';

function IdeasHeaderControlsVM() {
  const { data: criterions } = useCriterions();
  const { data: organizations } = useOrganisations();
  const { data: appealStatuses } = useAppealStatuses();

  const [searchParams, setSearchParams] = useSearchParams();
  const [fields, setFields] = useState<FieldType[]>([]);

  const actorTypeId = Number(getCookie("actorTypeId"));

  useEffect(() => {
    if (criterions) {
      const mappedFields = criterions.map((criterion) => ({
        type: "group" as const,
        fields: [
          {
            inputType: "checkbox" as const,
            name: "CriterionIds",
            value: criterion.id,
            label: criterion.title,
          }
        ]
      }));
      setFields(mappedFields);
    }
  }, [criterions]);

  const appliedDateFormatDate = searchParams.get("Date") ? formatDate(searchParams.get("Date")!) : "";
  const methods = useForm({
    resolver: zodResolver(IdeasTableFilterSchema),
    defaultValues: {
      name: searchParams.get("ApplierName") || "",
      surname: searchParams.get("ApplierSurname") || "",
      email: searchParams.get("ApplierEmail") || "",
      appliedDate: appliedDateFormatDate || "",
      organization: Number(searchParams.get("OrganisationId")) || null,
      appealStatus: Number(searchParams.get("AppealStatusIds")) || null,
    },
  });
  
  const methodsCriterias = useForm({
    resolver: zodResolver(IdeasTableCriteriaSchema),
    defaultValues: {
      CriterionIds: searchParams
        .getAll("CriterionIds")
        .map((v) => Number(v))
        .filter((n) => Number.isFinite(n)),
    },
  });

  const handleResetCriterias = () => {
    methodsCriterias.reset({
      CriterionIds: [],
    });
  };

  const handleReset = () => {
    methods.reset({
      name: "",
      surname: "",
      email: "",
      appliedDate: "",
      organization: null,
      appealStatus: null,
    });
  };

  const onError = (data: FieldErrors) => {
    console.error("error:", data);
  };

  const onErrorCriterias = (data: FieldErrors) => {
    console.error("error:", data);
  };

  const handleFilter = methods.handleSubmit((data) => {
    setSearchParams((params) => {
      const newParams = new URLSearchParams(params);

      const filterParamNames = [
        "ApplierName",
        "ApplierSurname",
        "ApplierEmail",
        "Date",
        "OrganisationId",
        "topic",
        "AppealStatusIds"
      ];
      filterParamNames.forEach((paramName) => newParams.delete(paramName));

      // Map model fields to URL params
      const paramMapping: Record<string, string> = {
        name: "ApplierName",
        surname: "ApplierSurname",
        email: "ApplierEmail",
        organization: "OrganisationId",
        appliedDate: "Date",
        appealStatus: "AppealStatusIds"
      };

      // Add only non-empty filter values
      // Add only non-empty filter values
      // Add only non-empty filter values
      for (const key in data) {
        const value = data[key as keyof IdeasFilterModel];
        if (value !== null && value !== undefined && value !== "") {
          const paramName = paramMapping[key] || key;

          // Special handling for date field
          if (key === 'appliedDate' && typeof value === 'string') {
            try {
              const formattedDate = formatDateForBackend(value);
              newParams.set(paramName, formattedDate);
            } catch (error) {
              console.error('Date formatting error:', error);
            }
          } else {
            newParams.set(paramName, String(value));
          }
        }
      }
      return newParams;
    });
  }, onError);

  const handleFilterCriterias = methodsCriterias.handleSubmit((data) => {
    setSearchParams((params) => {
      const newParams = new URLSearchParams(params);

      // Remove existing CriterionIds first
      newParams.delete("CriterionIds");

      // Append selected ids as repeated query params
      (data.CriterionIds || []).forEach((id) => {
        newParams.append("CriterionIds", String(id));
      });

      return newParams;
    });
  }, onErrorCriterias);

  return {
    methods,
    handleReset,
    handleFilter,
    methodsCriterias,
    handleResetCriterias,
    handleFilterCriterias,
    fields,
    organizations,
    appealStatuses,
    actorTypeId
  };
}

export default IdeasHeaderControlsVM;