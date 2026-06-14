import { DropdownsMapper } from "../mappers/dropdowns.mapper";
import { getAppealClaimsService } from "../services/appeal_claims..service";
import { getAppealFileTypesService } from "../services/appeal_file_types.service";
import { getAppealStatusesService } from "../services/appeal_statuses.service";
import { getOrganisationsService } from "../services/organisations.service";
import { getRolesService } from "../services/roles.service";
import { DropdownRepositoryType } from "./dropdown.repositroy.type";

export const DropdownsRepository: DropdownRepositoryType = {
    async organisations() {
        const getOrganisations = await getOrganisationsService();
        return DropdownsMapper.resDtoToModel(getOrganisations);
    },
    async appealStatuses() {
        const getAppealStatuses = await getAppealStatusesService();
        return DropdownsMapper.resDtoToModel(getAppealStatuses);
    },
    async appealFileTypes() {
        const getAppealFileTypes = await getAppealFileTypesService();
        return DropdownsMapper.resDtoToModel(getAppealFileTypes);
    },
    async roles() {
        const getRoles = await getRolesService();
        return DropdownsMapper.resDtoToModel(getRoles);
    },
    async appealClaims(query){
         const getAppealClaims = await getAppealClaimsService(query);
        return DropdownsMapper.resDtoToModel(getAppealClaims);
    }
};
