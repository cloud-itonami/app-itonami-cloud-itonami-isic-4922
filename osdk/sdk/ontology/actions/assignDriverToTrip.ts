import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignDriverToTrip {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    driverId: {
      displayName: 'DriverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    driverName: {
      displayName: 'DriverName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    fitnessExpiry: {
      displayName: 'FitnessExpiry';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseClass: {
      displayName: 'LicenseClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalTripsCompleted: {
      displayName: 'TotalTripsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
  };

  /**
   * Assign a qualified driver to a scheduled coach trip based on availability and fitness certification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly driverId: ActionParam.PrimitiveType<'string'>;

    readonly driverName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fitnessExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseClass: ActionParam.PrimitiveType<'string'>;

    readonly totalTripsCompleted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a qualified driver to a scheduled coach trip based on availability and fitness certification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignDriverToTrip.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignDriverToTrip.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a qualified driver to a scheduled coach trip based on availability and fitness certification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} driverId
 * @param {ActionParam.PrimitiveType<"string">} driverName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} fitnessExpiry
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"string">} licenseClass
 * @param {ActionParam.PrimitiveType<"integer">} [totalTripsCompleted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignDriverToTrip extends ActionDefinition<assignDriverToTrip.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignDriverToTrip';
    description: 'Assign a qualified driver to a scheduled coach trip based on availability and fitness certification.';
    displayName: 'Assign Driver to Trip';
    modifiedEntities: {
      DriverRoster: {
        created: true;
        modified: false;
      };
    };
    parameters: assignDriverToTrip.ParamsDefinition;
    rid: 'ri.action.assign-driver-to-trip';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-driver-to-trip';

    signatures: assignDriverToTrip.Signatures;
  };
  apiName: 'assignDriverToTrip';
  type: 'action';
  unsanitizedApiName: 'assign-driver-to-trip';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignDriverToTrip: assignDriverToTrip = {
  apiName: 'assignDriverToTrip',
  type: 'action',
  unsanitizedApiName: 'assign-driver-to-trip',
  osdkMetadata: $osdkMetadata,
};
