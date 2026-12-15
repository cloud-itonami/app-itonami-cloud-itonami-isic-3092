import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShipmentOrder } from './ShipmentOrder.js';
import type { EquipmentMaintenanceRecord } from './EquipmentMaintenanceRecord.js';
import type { SafetyConcern } from './SafetyConcern.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace ProductionBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'concernId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'maintenanceId'
    | 'productCategory'
    | 'quantity'
    | 'updatedAt'
    | 'validationDigest'
    | 'weightCapacityKg'
    | 'weldDefectRate';

  export interface Links {
    readonly concern: $SingleLinkAccessor<SafetyConcern>;
    readonly ledgerEntry: $SingleLinkAccessor<AuditLedgerEntry>;
    readonly maintenanceRecord: $SingleLinkAccessor<EquipmentMaintenanceRecord>;
    readonly shipmentOrders: ShipmentOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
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
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'MaintenanceId'
     */
    readonly maintenanceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductCategory'
     */
    readonly productCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Quantity'
     */
    readonly quantity: $PropType['integer'] | undefined;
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
     *   display name: 'WeightCapacityKg'
     */
    readonly weightCapacityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WeldDefectRate'
     */
    readonly weldDefectRate: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProductionBatch, ProductionBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionBatch.Props = keyof ProductionBatch.Props,
  > = $Osdk.Instance<ProductionBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionBatch.Props = keyof ProductionBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionBatch.ObjectSet;
    props: ProductionBatch.Props;
    linksType: ProductionBatch.Links;
    strictProps: ProductionBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'ProductionBatch';
    description: 'A manufacturing batch of bicycles or mobility devices tracked through the plant, including product category, weight capacity, quantity, and weld defect rate.';
    displayName: 'Production Batch';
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
      concern: $ObjectMetadata.Link<SafetyConcern, false>;
      ledgerEntry: $ObjectMetadata.Link<AuditLedgerEntry, false>;
      maintenanceRecord: $ObjectMetadata.Link<EquipmentMaintenanceRecord, false>;
      shipmentOrders: $ObjectMetadata.Link<ShipmentOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'MaintenanceId'
       */
      maintenanceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductCategory'
       */
      productCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Quantity'
       */
      quantity: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'WeightCapacityKg'
       */
      weightCapacityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WeldDefectRate'
       */
      weldDefectRate: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ProductionBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionBatch = {
  type: 'object',
  apiName: 'ProductionBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionBatch',
  },
} satisfies ProductionBatch & { internalDoNotUseMetadata: { rid: string } } as ProductionBatch;
