export const endpoints = {
  getSIMA: () => "/Auth/generate-qr-for-login",

  ideasGetAll: (query: string) => `/v1/idea/appeal/getAll${query}`,
  getIdeaById: (id: number) => `/v1/idea/appeal/${id}`,

  criterions: {
    getAll: () => "/v1/criterions",
    evaluate: (id: number) => `/v1/criterion/evaluate/${id}`,
    getApproverCriterias: (query: string) => `/v1/criteria/get?${query}`
  },

  idea: {
    createIdea: () => "/v1/idea/appeal/create",
    appealVerify: () => "/v1/idea/appeal/verify",
    changeStatus: (id: number) => `/v1/ideal/appeal/changeStatus/${id}`,
    createComment: () => "/v1/idea/comment/create",
    updateCommentMark: (id: number) => `/v1/idea/comment/mark/update/${id}`,
    getApplierInfoByEmail: (query:string) => `v1/ideal/appeal/getApplierInfoByEmail?email=${query}`,
  },
  dropdown: {
    appealFileTypes: () => "/v1/appealFileTypes",
    organisations: () => "/v1/organisations",
    appealStatuses: () => "/v1/appealStatuses",
    appealClaims: (query: string) => `/v1/appealClaims${query}`,
    roles: () => "/v1/userRoles",
  },
  user: {
    userGet: (query: string) => `/v1/idea/user/getAll${query}`,
    userGetById: (id: number) => `/v1/idea/user/getUserForEdit/${id}`,
    userCreate: () => "/v1/idea/user/create",
    userUpdate: (id: number) => `/v1/idea/user/update/${id}`,
    userDeactivate: (id: number) => `/v1/idea/user/updateStatus/${id}`,
    userUpdateRoles: () => "/v1/idea/user/updateRole",
  },
  report: {
    ratings: (query: string) => `/v1/applier/rating/get${query}`,
    topOrganisation: (query: string) => `/v1/topOrganisation/get${query}`,
    exportTopOrganisation: (query: string) => `/v1/exportTopOrganisation/excel${query}`,
    ratingGetIdeas: (query: string) => `v1/getIdeas?${query}`,
  }
};
