import { CreateIdeaModel } from "../models/create_idea.model";

export const createIdeaMapper = {
  modelToFormData: (model: CreateIdeaModel): FormData => {
    const formData = new FormData();
    formData.append("Applier.Name", model.applier.name);
    formData.append("Applier.Surname", model.applier.surname);
    formData.append("Applier.Patronymic", model.applier.patronymic || "");
    formData.append("Applier.Email", model.applier.email);
    formData.append("OrganisationId", model.organisationId.toString());
    formData.append("Topic", model.topic);
    formData.append("Text", model.text);

    model.criterions.forEach((c, index) => {
      formData.append(`Criterions[${index}].Id`, c.id?.toString() || "");
      formData.append(`Criterions[${index}].Value`, c.value?.toString() || "");
    });

    if (model.appealFiles && model.appealFiles.length > 0) {
      model.appealFiles.forEach((item: any) => {
        formData.append("AppealFiles", item.file);
      });
    }

    return formData;
  },
};
