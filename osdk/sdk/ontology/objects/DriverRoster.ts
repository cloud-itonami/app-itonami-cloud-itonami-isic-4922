import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CoachTrip } from './CoachTrip.js';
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

export namespace DriverRoster {
  export type PropertyKeys =
    | 'createdAt'
    | 'driverId'
    | 'driverName'
    | 'egressPermitted'
    | 'executionMode'
    | 'fitnessExpiry'
    | 'governanceStatus'
    | 'isAvailable'
    | 'licenseClass'
    | 'totalTripsCompleted'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly driverTrips: CoachTrip.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DriverId'
     */
    readonly driverId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DriverName'
     */
    readonly driverName: $PropType['string'] | undefined;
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
     *   display name: 'FitnessExpiry'
     */
    readonly fitnessExpiry: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAvailable'
     */
    readonly isAvailable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseClass'
     */
    readonly licenseClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalTripsCompleted'
     */
    readonly totalTripsCompleted: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DriverRoster, DriverRoster.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DriverRoster.Props = keyof DriverRoster.Props,
  > = $Osdk.Instance<DriverRoster, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DriverRoster.Props = keyof DriverRoster.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DriverRoster extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DriverRoster';
  primaryKeyApiName: 'driverId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DriverRoster.ObjectSet;
    props: DriverRoster.Props;
    linksType: DriverRoster.Links;
    strictProps: DriverRoster.StrictProps;
    requiredProps: 'driverId';
    apiName: 'DriverRoster';
    description: 'A driver assigned to the operator, tracked for fitness certification and trip assignment.';
    displayName: 'Driver Roster';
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
      driverTrips: $ObjectMetadata.Link<CoachTrip, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'driverId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DriverId'
       */
      driverId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DriverName'
       */
      driverName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FitnessExpiry'
       */
      fitnessExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAvailable'
       */
      isAvailable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseClass'
       */
      licenseClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalTripsCompleted'
       */
      totalTripsCompleted: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.DriverRoster';
    status: 'ACTIVE';
    titleProperty: 'driverId';
    type: 'object';
    visibility: undefined;
  };
}

export const DriverRoster = {
  type: 'object',
  apiName: 'DriverRoster',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'driverId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DriverRoster',
  },
} satisfies DriverRoster & { internalDoNotUseMetadata: { rid: string } } as DriverRoster;
