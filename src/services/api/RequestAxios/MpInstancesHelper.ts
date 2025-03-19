type Instance = {
  defaults: {
    headers: {
      Authorization: string;
      'Content-Type': string;
    };
  };
};

export const removeAuthorizationToken = (instances: Record<string, Instance>) => {
  for (const key of Object.keys(instances)) {
    instances[key].defaults.headers.Authorization = '';
    instances[key].defaults.headers['Content-Type'] = 'application/json';
  }
};
