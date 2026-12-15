import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleNewTrip {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualRidership: {
      displayName: 'ActualRidership';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationStation: {
      displayName: 'DestinationStation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    driverId: {
      displayName: 'DriverId';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originStation: {
      displayName: 'OriginStation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedRidership: {
      displayName: 'PlannedRidership';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scheduledArrival: {
      displayName: 'ScheduledArrival';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledDeparture: {
      displayName: 'ScheduledDeparture';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tripId: {
      displayName: 'TripId';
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
  };

  /**
   * Create a new scheduled intercity coach trip with origin, destination, and departure time.
   */
  export interface Params {
    readonly actualRidership?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationStation: ActionParam.PrimitiveType<'string'>;

    readonly driverId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originStation: ActionParam.PrimitiveType<'string'>;

    readonly plannedRidership?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scheduledArrival?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledDeparture: ActionParam.PrimitiveType<'timestamp'>;

    readonly tripId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new scheduled intercity coach trip with origin, destination, and departure time.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleNewTrip.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleNewTrip.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new scheduled intercity coach trip with origin, destination, and departure time.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [actualRidership]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationStation
 * @param {ActionParam.PrimitiveType<"string">} [driverId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originStation
 * @param {ActionParam.PrimitiveType<"integer">} [plannedRidership]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledArrival]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDeparture
 * @param {ActionParam.PrimitiveType<"string">} tripId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleNewTrip extends ActionDefinition<scheduleNewTrip.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleNewTrip';
    description: 'Create a new scheduled intercity coach trip with origin, destination, and departure time.';
    displayName: 'Schedule New Trip';
    modifiedEntities: {
      CoachTrip: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleNewTrip.ParamsDefinition;
    rid: 'ri.action.schedule-new-trip';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-new-trip';

    signatures: scheduleNewTrip.Signatures;
  };
  apiName: 'scheduleNewTrip';
  type: 'action';
  unsanitizedApiName: 'schedule-new-trip';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleNewTrip: scheduleNewTrip = {
  apiName: 'scheduleNewTrip',
  type: 'action',
  unsanitizedApiName: 'schedule-new-trip',
  osdkMetadata: $osdkMetadata,
};
