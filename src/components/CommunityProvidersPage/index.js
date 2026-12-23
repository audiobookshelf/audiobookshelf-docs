import React from 'react';

import styles from './styles.module.css';
import {communityProviders} from './communityProvidersData';

function ExternalLink({href, children}) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function HostedProviderDropdown({hostedOptions}) {
  const endpointCount = hostedOptions.reduce(
    (count, provider) => count + provider.endpoints.length,
    0,
  );

  if (endpointCount === 0) {
    return null;
  }

  return (
    <details className={styles.hostedDetails}>
      <summary aria-label={`${endpointCount} community-hosted endpoints`}>
        {endpointCount} hosted
      </summary>
      <div className={styles.hostedPanel}>
        {hostedOptions.map((hostedOption) => (
          <section className={styles.hostedProvider} key={hostedOption.name}>
            {hostedOptions.length > 1 && <h4>{hostedOption.name}</h4>}
            <dl className={styles.hostedMeta}>
              <div>
                <dt>Auth</dt>
                <dd>{hostedOption.auth}</dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  <ExternalLink href={hostedOption.contact.url}>
                    {hostedOption.contact.label}
                  </ExternalLink>
                </dd>
              </div>
              <div>
                <dt>Notes</dt>
                <dd>
                  {hostedOption.notes}
                  {hostedOption.documentationUrl && (
                    <>
                      {' '}
                      <ExternalLink href={hostedOption.documentationUrl}>
                        Provider documentation
                      </ExternalLink>
                    </>
                  )}
                </dd>
              </div>
            </dl>
            <table className={styles.endpointTable}>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Source</th>
                  <th scope="col">URL</th>
                </tr>
              </thead>
              <tbody>
                {hostedOption.endpoints.map((endpoint, index) => (
                  <tr key={endpoint.url}>
                    <th scope="row">{index + 1}</th>
                    <td>{endpoint.label}</td>
                    <td className={styles.url}>
                      <ExternalLink href={endpoint.url}>{endpoint.url}</ExternalLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
    </details>
  );
}

export default function CommunityProvidersPage() {
  return (
    <div className={styles.providerList}>
      {communityProviders.map((provider) => (
        <article className={styles.providerCard} key={provider.name}>
          <div className={styles.providerHeader}>
            <h3 className={styles.providerName}>
              <ExternalLink href={provider.repository}>
                {provider.name}
              </ExternalLink>
            </h3>
          </div>
          <p className={styles.providerNotes}>{provider.notes}</p>
          <HostedProviderDropdown
            hostedOptions={provider.hostedOptions ?? []}
          />
        </article>
      ))}
    </div>
  );
}
