import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateMaintenanceProcurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractStart: {
      displayName: 'ContractStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    providerId: {
      displayName: 'ProviderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    providerName: {
      displayName: 'ProviderName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceScope: {
      displayName: 'ServiceScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vehicleId: {
      displayName: 'VehicleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Request maintenance service from a registered provider for a fleet vehicle.
   */
  export interface Params {
    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly contractStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly providerId: ActionParam.PrimitiveType<'string'>;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly serviceScope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehicleId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Request maintenance service from a registered provider for a fleet vehicle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateMaintenanceProcurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateMaintenanceProcurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Request maintenance service from a registered provider for a fleet vehicle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [contractStart]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} providerId
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"string">} serviceScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [vehicleId]
 */
export interface initiateMaintenanceProcurement extends ActionDefinition<initiateMaintenanceProcurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateMaintenanceProcurement';
    description: 'Request maintenance service from a registered provider for a fleet vehicle.';
    displayName: 'Initiate Maintenance Procurement';
    modifiedEntities: {
      MaintenanceProvider: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateMaintenanceProcurement.ParamsDefinition;
    rid: 'ri.action.initiate-maintenance-procurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-maintenance-procurement';

    signatures: initiateMaintenanceProcurement.Signatures;
  };
  apiName: 'initiateMaintenanceProcurement';
  type: 'action';
  unsanitizedApiName: 'initiate-maintenance-procurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateMaintenanceProcurement: initiateMaintenanceProcurement = {
  apiName: 'initiateMaintenanceProcurement',
  type: 'action',
  unsanitizedApiName: 'initiate-maintenance-procurement',
  osdkMetadata: $osdkMetadata,
};
