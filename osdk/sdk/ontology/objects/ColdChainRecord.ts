import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcessingOperation } from './ProcessingOperation.js';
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

export namespace ColdChainRecord {
  export type PropertyKeys =
    | 'coldChainId'
    | 'createdAt'
    | 'currentHumidityPercent'
    | 'currentTemperatureCelsius'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isWithinRange'
    | 'lastReadingTimestamp'
    | 'operationId'
    | 'storageLocation'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operation: $SingleLinkAccessor<ProcessingOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ColdChainId'
     */
    readonly coldChainId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentHumidityPercent'
     */
    readonly currentHumidityPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentTemperatureCelsius'
     */
    readonly currentTemperatureCelsius: $PropType['double'] | undefined;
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
     *   display name: 'IsWithinRange'
     */
    readonly isWithinRange: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReadingTimestamp'
     */
    readonly lastReadingTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageLocation'
     */
    readonly storageLocation: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ColdChainRecord, ColdChainRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColdChainRecord.Props = keyof ColdChainRecord.Props,
  > = $Osdk.Instance<ColdChainRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColdChainRecord.Props = keyof ColdChainRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ColdChainRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ColdChainRecord';
  primaryKeyApiName: 'coldChainId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ColdChainRecord.ObjectSet;
    props: ColdChainRecord.Props;
    linksType: ColdChainRecord.Links;
    strictProps: ColdChainRecord.StrictProps;
    requiredProps: 'coldChainId';
    apiName: 'ColdChainRecord';
    description: 'Temperature and humidity monitoring record for a cold-storage or transport segment, enforcing batch-temperature and storage-time range checks.';
    displayName: 'Cold-Chain Record';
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
      operation: $ObjectMetadata.Link<ProcessingOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'coldChainId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ColdChainId'
       */
      coldChainId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentHumidityPercent'
       */
      currentHumidityPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentTemperatureCelsius'
       */
      currentTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsWithinRange'
       */
      isWithinRange: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReadingTimestamp'
       */
      lastReadingTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageLocation'
       */
      storageLocation: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ColdChainRecord';
    status: 'ACTIVE';
    titleProperty: 'coldChainId';
    type: 'object';
    visibility: undefined;
  };
}

export const ColdChainRecord = {
  type: 'object',
  apiName: 'ColdChainRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'coldChainId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ColdChainRecord',
  },
} satisfies ColdChainRecord & { internalDoNotUseMetadata: { rid: string } } as ColdChainRecord;
