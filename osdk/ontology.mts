import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4922 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCoachTrip = defineObject({
  apiName: "CoachTrip",
  displayName: "Coach Trip",
  pluralDisplayName: "Coach Trips",
  description: "A scheduled intercity or chartered coach trip from origin to destination, carrying ridership and dispatch data.",
  primaryKeyPropertyApiName: "tripId",
  titlePropertyApiName: "tripId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tripId: str(),
    originStation: str(),
    destinationStation: str(),
    scheduledDeparture: ts(),
    scheduledArrival: ts(),
    plannedRidership: int(),
    actualRidership: int(),
    driverId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicleFleet = defineObject({
  apiName: "VehicleFleet",
  displayName: "Vehicle Fleet",
  pluralDisplayName: "Vehicle Fleets",
  description: "A registered coach vehicle in the operator's fleet, tracked for maintenance and dispatch assignment.",
  primaryKeyPropertyApiName: "vehicleId",
  titlePropertyApiName: "vehicleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vehicleId: str(),
    vehicleType: str(),
    seatingCapacity: int(),
    lastMaintenanceDate: ts(),
    operationalStatus: str(),
    mileageKm: dbl(),
    tripId: str(),
    concernId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRouteTimetable = defineObject({
  apiName: "RouteTimetable",
  displayName: "Route Timetable",
  pluralDisplayName: "Route Timetables",
  description: "A defined route with its associated timetable of scheduled stops and departure intervals.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeName: str(),
    totalDistanceKm: dbl(),
    estimatedDurationMin: int(),
    stopCount: int(),
    activeFrom: ts(),
    tripId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue related to vehicle defects, driver fitness, or route hazards requiring resolution.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernType: str(),
    severity: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceProvider = defineObject({
  apiName: "MaintenanceProvider",
  displayName: "Maintenance Provider",
  pluralDisplayName: "Maintenance Providers",
  description: "A registered external provider contracted for fleet maintenance and procurement coordination.",
  primaryKeyPropertyApiName: "providerId",
  titlePropertyApiName: "providerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerId: str(),
    providerName: str(),
    serviceScope: str(),
    certificationLevel: str(),
    contractStart: ts(),
    isActive: bool(),
    vehicleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDriverRoster = defineObject({
  apiName: "DriverRoster",
  displayName: "Driver Roster",
  pluralDisplayName: "Driver Rosters",
  description: "A driver assigned to the operator, tracked for fitness certification and trip assignment.",
  primaryKeyPropertyApiName: "driverId",
  titlePropertyApiName: "driverId",
  implementsInterfaces: interfaceMapping,
  properties: {
    driverId: str(),
    driverName: str(),
    licenseClass: str(),
    fitnessExpiry: ts(),
    totalTripsCompleted: int(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTripAssignedToVehicle = defineLink({
  apiName: "tripAssignedToVehicle",
  one: {
    object: objCoachTrip,
    metadata: {
      apiName: "assignedTrips",
      displayName: "assignedTrips",
      pluralDisplayName: "assignedTrips",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleFleet,
    metadata: {
      apiName: "vehicleAssignments",
      displayName: "vehicleAssignments",
      pluralDisplayName: "vehicleAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tripId",
});

export const linkTripFollowsRoute = defineLink({
  apiName: "tripFollowsRoute",
  one: {
    object: objCoachTrip,
    metadata: {
      apiName: "routeTrips",
      displayName: "routeTrips",
      pluralDisplayName: "routeTrips",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteTimetable,
    metadata: {
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tripId",
});

export const linkVehicleMaintainedBy = defineLink({
  apiName: "vehicleMaintainedBy",
  one: {
    object: objVehicleFleet,
    metadata: {
      apiName: "maintainedVehicles",
      displayName: "maintainedVehicles",
      pluralDisplayName: "maintainedVehicles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceProvider,
    metadata: {
      apiName: "maintenanceProvider",
      displayName: "maintenanceProvider",
      pluralDisplayName: "maintenanceProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "vehicleId",
});

export const linkDriverAssignedToTrip = defineLink({
  apiName: "driverAssignedToTrip",
  one: {
    object: objDriverRoster,
    metadata: {
      apiName: "driverTrips",
      displayName: "driverTrips",
      pluralDisplayName: "driverTrips",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoachTrip,
    metadata: {
      apiName: "assignedDriver",
      displayName: "assignedDriver",
      pluralDisplayName: "assignedDriver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "driverId",
});

export const linkSafetyConcernOnVehicle = defineLink({
  apiName: "safetyConcernOnVehicle",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "vehicleConcerns",
      displayName: "vehicleConcerns",
      pluralDisplayName: "vehicleConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleFleet,
    metadata: {
      apiName: "concernedVehicle",
      displayName: "concernedVehicle",
      pluralDisplayName: "concernedVehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const actionScheduleNewTrip = defineCreateObjectAction({
  objectType: objCoachTrip,
  apiName: "schedule-new-trip",
  displayName: "Schedule New Trip",
  description: "Create a new scheduled intercity coach trip with origin, destination, and departure time.",
  status: "active",
  parameterConfiguration: {
    tripId: reqStr(),
    originStation: reqStr(),
    destinationStation: reqStr(),
    scheduledDeparture: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Report a new safety concern related to vehicle defect, driver fitness, or route hazard.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignDriverToTrip = defineCreateObjectAction({
  objectType: objDriverRoster,
  apiName: "assign-driver-to-trip",
  displayName: "Assign Driver to Trip",
  description: "Assign a qualified driver to a scheduled coach trip based on availability and fitness certification.",
  status: "active",
  parameterConfiguration: {
    driverId: reqStr(),
    driverName: reqStr(),
    licenseClass: reqStr(),
    fitnessExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateMaintenanceProcurement = defineCreateObjectAction({
  objectType: objMaintenanceProvider,
  apiName: "initiate-maintenance-procurement",
  displayName: "Initiate Maintenance Procurement",
  description: "Request maintenance service from a registered provider for a fleet vehicle.",
  status: "active",
  parameterConfiguration: {
    providerId: reqStr(),
    providerName: reqStr(),
    serviceScope: reqStr(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Mark a previously flagged safety concern as resolved after corrective action.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
