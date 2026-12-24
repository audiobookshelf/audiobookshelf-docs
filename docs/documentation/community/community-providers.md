---
id: community-providers
title: Metadata Providers
sidebar_position: 3
---

import CommunityProvidersPage from '@site/src/components/CommunityProvidersPage';

Custom book metadata providers can be added to your Audiobookshelf server through the `Item Metadata Tools` in the server settings.
To add a custom provider you will need the address of the provider (a URL if a public community provider or the IP and port if you're running the custom provider yourself).
If an authorization token is needed you will also add that here.

![Adding Custom Metadata Provider](/pages/custom_metadata/adding_provider.png)

## Creating a custom provider

The request and response format that ABS expects for the API is defined in [this OpenAPI spec](https://github.com/audiobookshelf/audiobookshelf/blob/master/custom-metadata-provider-specification.yaml).

## Community providers

:::warning

The following projects are not maintained by the Audiobookshelf team nor did any of the Audiobookshelf team members check them for security issues. **Use at your own risk.**

:::

These custom metadata providers have been made by the community and are not maintained as part of the core project.
Some community members also host public endpoints for these providers, and this information can be found by expanding the **Community-hosted options** under each provider.
Please refer to the provider documentation for information about how to set up the provider and the authorization value.

Issues with metadata providers should be brought up to the provider author and not in the main ABS repositories.
Issues with a hosted provider should be brought up to the person hosting the provider.

If you have created or host a custom provider and want to share, you can [open a PR](https://github.com/audiobookshelf/audiobookshelf-docs/blob/master/src/components/CommunityProvidersPage/communityProvidersData.js) to add your information.

<CommunityProvidersPage />
