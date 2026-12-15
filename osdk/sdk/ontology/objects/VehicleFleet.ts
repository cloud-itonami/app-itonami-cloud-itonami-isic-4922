import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CoachTrip } from './CoachTrip.js';
import type { MaintenanceProvider } from './MaintenanceProvider.js';
import type { SafetyConcern } from './SafetyConcern.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VehicleFleet {
  export type PropertyKeys =
    | 'concernId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastMaintenanceDate'
    | 'mileageKm'
    | 'operationalStatus'
    | 'seatingCapacity'
    | 'tripId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vehicleId'
    | 'vehicleType';

  export interface Links {
    readonly concernedVehicle: $SingleLinkAccessor<SafetyConcern>;
    readonly maintainedVehicles: MaintenanceProvider.ObjectSet;
    readonly vehicleAssignments: $SingleLinkAccessor<CoachTrip>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConcernId'
     */
    readonly concernId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMaintenanceDate'
     */
    readonly lastMaintenanceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MileageKm'
     */
    readonly mileageKm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalStatus'
     */
    readonly operationalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeatingCapacity'
     */
    readonly seatingCapacity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TripId'
     */
    readonly tripId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VehicleId'
     */
    readonly vehicleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VehicleType'
     */
    readonly vehicleType: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VehicleFleet, VehicleFleet.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleFleet.Props = keyof VehicleFleet.Props,
  > = $Osdk.Instance<VehicleFleet, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleFleet.Props = keyof VehicleFleet.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VehicleFleet extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VehicleFleet';
  primaryKeyApiName: 'vehicleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VehicleFleet.ObjectSet;
    props: VehicleFleet.Props;
    linksType: VehicleFleet.Links;
    strictProps: VehicleFleet.StrictProps;
    requiredProps: 'vehicleId';
    apiName: 'VehicleFleet';
    description: "A registered coach vehicle in the operator's fleet, tracked for maintenance and dispatch assignment.";
    displayName: 'Vehicle Fleet';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      concernedVehicle: $ObjectMetadata.Link<SafetyConcern, false>;
      maintainedVehicles: $ObjectMetadata.Link<MaintenanceProvider, true>;
      vehicleAssignments: $ObjectMetadata.Link<CoachTrip, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'vehicleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConcernId'
       */
      concernId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMaintenanceDate'
       */
      lastMaintenanceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MileageKm'
       */
      mileageKm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalStatus'
       */
      operationalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeatingCapacity'
       */
      seatingCapacity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TripId'
       */
      tripId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VehicleId'
       */
      vehicleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VehicleType'
       */
      vehicleType: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VehicleFleet';
    status: 'ACTIVE';
    titleProperty: 'vehicleId';
    type: 'object';
    visibility: undefined;
  };
}

export const VehicleFleet = {
  type: 'object',
  apiName: 'VehicleFleet',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'vehicleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VehicleFleet',
  },
} satisfies VehicleFleet & { internalDoNotUseMetadata: { rid: string } } as VehicleFleet;
