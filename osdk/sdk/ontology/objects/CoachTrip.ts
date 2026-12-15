import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VehicleFleet } from './VehicleFleet.js';
import type { RouteTimetable } from './RouteTimetable.js';
import type { DriverRoster } from './DriverRoster.js';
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

export namespace CoachTrip {
  export type PropertyKeys =
    | 'actualRidership'
    | 'createdAt'
    | 'destinationStation'
    | 'driverId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'originStation'
    | 'plannedRidership'
    | 'scheduledArrival'
    | 'scheduledDeparture'
    | 'tripId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedDriver: $SingleLinkAccessor<DriverRoster>;
    readonly assignedTrips: VehicleFleet.ObjectSet;
    readonly routeTrips: RouteTimetable.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualRidership'
     */
    readonly actualRidership: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationStation'
     */
    readonly destinationStation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DriverId'
     */
    readonly driverId: $PropType['string'] | undefined;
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
     *   display name: 'OriginStation'
     */
    readonly originStation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedRidership'
     */
    readonly plannedRidership: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledArrival'
     */
    readonly scheduledArrival: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDeparture'
     */
    readonly scheduledDeparture: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TripId'
     */
    readonly tripId: $PropType['string'];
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CoachTrip, CoachTrip.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoachTrip.Props = keyof CoachTrip.Props,
  > = $Osdk.Instance<CoachTrip, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoachTrip.Props = keyof CoachTrip.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoachTrip extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoachTrip';
  primaryKeyApiName: 'tripId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoachTrip.ObjectSet;
    props: CoachTrip.Props;
    linksType: CoachTrip.Links;
    strictProps: CoachTrip.StrictProps;
    requiredProps: 'tripId';
    apiName: 'CoachTrip';
    description: 'A scheduled intercity or chartered coach trip from origin to destination, carrying ridership and dispatch data.';
    displayName: 'Coach Trip';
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
      assignedDriver: $ObjectMetadata.Link<DriverRoster, false>;
      assignedTrips: $ObjectMetadata.Link<VehicleFleet, true>;
      routeTrips: $ObjectMetadata.Link<RouteTimetable, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tripId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualRidership'
       */
      actualRidership: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationStation'
       */
      destinationStation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DriverId'
       */
      driverId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OriginStation'
       */
      originStation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedRidership'
       */
      plannedRidership: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledArrival'
       */
      scheduledArrival: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDeparture'
       */
      scheduledDeparture: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TripId'
       */
      tripId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    };
    rid: 'ri.CoachTrip';
    status: 'ACTIVE';
    titleProperty: 'tripId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoachTrip = {
  type: 'object',
  apiName: 'CoachTrip',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tripId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoachTrip',
  },
} satisfies CoachTrip & { internalDoNotUseMetadata: { rid: string } } as CoachTrip;
