/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import axios, { type AxiosInstance } from 'axios';
import {
  beforeRequestHandler,
  requestErrorHandler,
} from './GlobalInterceptors';
import { EnvConfig } from 'envConfig';
const baseUrl = 'https://api.betterclockin.com/';
export const instance = {
  // eslint-disable-next-line @
  // typescript-eslint/naming-convention
  crm: axios.create({ baseURL: baseUrl }),
};

type InstancesNames = 'crm';
type Instances = {
  [k in InstancesNames]: AxiosInstance;
};

class ApiInstances {
  constructor(private readonly instances: Instances) {
    this.registerGlobalRequestInterceptors();
  }

  public get buffedInstances() {
    return this.instances;
  }

  public setAuthorizationToken = (token: string) => {
    for (const name of Object.keys(this.instances)) {
      const instanceName = name as InstancesNames;
      this.instances[instanceName].defaults.headers.Authorization =
        `Bearer ${token}`;
      this.instances[instanceName].defaults.headers['Content-Type'] =
        'application/json';
    }
  };

  private readonly registerGlobalRequestInterceptors = () => {
    const interceptors: any = {
      request: [beforeRequestHandler, requestErrorHandler],
      response: [null, requestErrorHandler],
    };
    for (const instance of Object.keys(this.instances) as InstancesNames[]) {
      for (const interceptor of Object.keys(interceptors)) {
        const [success, error] = interceptors[interceptor];

        if (interceptor === 'request') {
          this.instances[instance].interceptors.request.use(success, error);
        } else if (interceptor === 'response') {
          this.instances[instance].interceptors.response.use(success, error);
        }
      }
    }
  };
}

export const MpInstances = new ApiInstances(instance);
