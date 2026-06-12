import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureAzsadminKeyvault implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Azsadmin Keyvault',
                name: 'N8nDevAzureAzsadminKeyvault',
                icon: { light: 'file:./azure-azsadmin-keyvault.png', dark: 'file:./azure-azsadmin-keyvault.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Admin KeyVault Management Client.',
                defaults: { name: 'Azure Azsadmin Keyvault' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAzsadminKeyvaultApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
