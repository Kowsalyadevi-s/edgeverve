import { ActionsComponent } from '../app/actions/actions.component';
import { NewColumnDef } from '../app/interface/newColumnDefinition.interface';
import { LabelComponent } from '../app/label/label.component';
export const columnDefs: NewColumnDef[] = [
  {
    field: 'assetName',
    fieldType: 'link',
    cellRendererParams: { icon: 'visibility', urlPath: 'snapshot' },
    headerCheckboxSelection: true,
    checkboxSelection: true,
  },
  {
    field: 'location',
    fieldType: 'string',
    // cellRenderer: PrefixSuffixIconComponent,
    cellRendererParams: {
      icon: 'location_on',
    },
  },
  {
    field: 'state',
    fieldType: 'state',
    cellRendererParams: {
      options: [
        {
          label: 'Over Due',
          // color: 'red',
          // icon: 'priority_high',
        },
        {
          label: 'Due Soon',
          // color: 'orange',
          // icon: 'warning',
        },
        {
          label: 'OK',
          // color: 'green',
          // icon: 'done',
        },
      ],
    },
  },
  {
    field: 'odometer',
    fieldType: 'number',
    cellRendererParams: {
      suffix: 'mi',
    },
  },
  {
    field: 'reasonCode',
    fieldType: 'tag',
    cellRendererParams: {
      options: [
        {
          label: 'Scheduled Message',
          color: 'red',
        },
        {
          label: 'Sensor Report',
          color: 'purple',
        },
        {
          label: 'Fill End',
          color: 'green',
        },
      ],
    },
  },
  {
    field: 'liquidLevel',
    fieldType: 'progress',
    hide: true,
    cellRendererParams: {
      suffix: 'litres',
      icon: 'water_drop',
    },
  },
  {
    field: 'actions',
    fieldType: 'actions',
    cellRenderer: ActionsComponent,
    cellRendererParams: {
      options: [
        {
          label: 'View Snapshot',
          icon: 'visibility',
          routerLink: 'snapshot',
        },
        {
          label: 'Update Odometer',
          icon: 'update',
        },
        {
          label: 'Edit',
          icon: 'edit',
          apiEndpoint: 'v1/edit',
        },
      ],
    },
  },
  {
    field: 'actions',
    fieldType: 'actions',
    cellRenderer: ActionsComponent,
    hide: true,
    cellRendererParams: {
      actions: [
        {
          actionType: 'view',
          label: 'View Snapshot',
          routerLink: 'snapshot',
          routerLinkActive: true,
        },
        {
          actionType: 'modal',
          label: 'Update Odometer',
          componentName: 'UpdateOdometer',
        },
        {
          actionType: 'dialog',
          label: 'Change state',
        },
      ],
    },
  },
];

export const columnDefinition: NewColumnDef[] = [
  {
    field: 'sharedKey',
    fieldType: 'string',
    headerCheckboxSelection: true,
    checkboxSelection: true,
    sortable: true,
    filter: true,
    enableRowGroup: true,
  },
  {
    field: 'fromOrganization',
    fieldType: 'string',
    sortable: true,
    filter: true,
    enableRowGroup: true,
  },

  {
    field: 'toOrganization',
    fieldType: 'string',
    sortable: true,
    filter: true,
    enableRowGroup: true,
  },
  {
    field: 'status',
    fieldType: 'tag',
    cellRenderer: LabelComponent,
    sortable: true,
    filter: true,
    enableRowGroup: true,
    cellRendererParams: {
      type: 'badge',
      options: [
        {
          label: 'Active Share',
          color: 'green',
        },
        {
          label: 'Pending Acceptance',
          color: 'blue',
        },
        {
          label: 'Revoked',
          color: 'orange',
        },
      ],
    },
  },
  {
    field: 'contractExpiryDate',
    fieldType: 'date',
    sortable: true,
    filter: true,
    enableRowGroup: true,
  },
  {
    field: 'initiatedTime',
    fieldType: 'date',
    sortable: true,
    hide: true,
    filter: true,
  },
  {
    field: 'lastUpdatedTime',
    fieldType: 'date',
    sortable: true,
    hide: true,
    filter: true,
  },
  {
    field: 'initiatedBy',
    fieldType: 'date',
    sortable: true,
    filter: true,
    enableRowGroup: true,
  },
  {
    field: 'actions',
    fieldType: 'actions',
    enableRowGroup: true,

    cellRenderer: ActionsComponent,

    cellRendererParams: {
      options: [
        {
          label: 'Resend invitation and remind',
          icon: 'send',
          routerLink: 'snapshot',
        },
        {
          label: 'View activity',
          icon: 'visibility',
        },
        {
          label: 'Revoke invitation',
          icon: 'close',
        },
      ],
    },
  },
];

export const cascadeColumnDef: NewColumnDef[] = [
  {
    field: 'accessControlPolicyID',
    fieldType: 'string',
    sortable: true,
    filter: true,
  },
  {
    field: 'description',
    fieldType: 'string',
    sortable: true,
    filter: true,
  },
  {
    field: 'sharedType',
    fieldType: 'tag',
    cellRenderer: LabelComponent,
    sortable: true,
    filter: true,
    cellRendererParams: {
      type: 'badge',

      options: [
        {
          label: 'External Organization',
          color: 'gray',
        },
      ],
    },
  },
  {
    field: 'createdBy',
    fieldType: 'string',
    sortable: true,
    filter: true,
  },
  {
    field: 'createdTime',
    fieldType: 'date',
    sortable: true,
    hide: true,
    filter: true,
  },
  {
    field: 'updatedBy',
    fieldType: 'string',
    sortable: true,
    filter: true,
  },
  {
    field: 'updatedTime',
    fieldType: 'date',
    sortable: true,
    hide: true,
    filter: true,
  },
  {
    field: 'actions',
    fieldType: 'actions',
    cellRenderer: ActionsComponent,
    cellRendererParams: {
      options: [
        {
          label: 'Edit Access Control Policy',
          icon: 'edit',
        },
        {
          label: 'Assign Access Control Policy',
          icon: 'sell',
        },
        {
          label: 'Disable Access Control Policy',
          icon: 'delete',
        },
      ],
    },
  },
];
