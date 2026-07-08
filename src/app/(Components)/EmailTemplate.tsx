import * as React from 'react';

interface EmailTemplateProps {
  name: string;
  email: string;
  message: string;
}

export function EmailTemplate({ name, email, message }: EmailTemplateProps) {
  return (
    <table
      role="presentation"
      width="100%"
      cellPadding={0}
      cellSpacing={0}
      style={{
        margin: 0,
        padding: '32px 0',
        backgroundColor: '#f4f4f7',
        fontFamily:
          "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      <tbody>
        <tr>
          <td align="center">
            <table
              role="presentation"
              width={560}
              cellPadding={0}
              cellSpacing={0}
              style={{
                width: '560px',
                maxWidth: '100%',
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
              }}
            >
              <tbody>
                {/* Header */}
                <tr>
                  <td
                    style={{
                      background:
                        'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                      padding: '32px 40px',
                    }}
                  >
                    <p
                      style={{
                        margin: 0,
                        fontSize: '13px',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.75)',
                      }}
                    >
                      New Enquiry
                    </p>
                    <h1
                      style={{
                        margin: '6px 0 0',
                        fontSize: '24px',
                        fontWeight: 700,
                        color: '#ffffff',
                      }}
                    >
                      Hey Thirumangai, you&apos;ve got a message! 👋
                    </h1>
                  </td>
                </tr>

                {/* Body */}
                <tr>
                  <td style={{ padding: '32px 40px' }}>
                    <p
                      style={{
                        margin: '0 0 24px',
                        fontSize: '15px',
                        lineHeight: '22px',
                        color: '#4b5563',
                      }}
                    >
                      Someone just reached out through your portfolio contact
                      form. Here are the details:
                    </p>

                    {/* Name */}
                    <p
                      style={{
                        margin: '0 0 4px',
                        fontSize: '12px',
                        fontWeight: 600,
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                        color: '#9ca3af',
                      }}
                    >
                      Name
                    </p>
                    <p
                      style={{
                        margin: '0 0 20px',
                        fontSize: '16px',
                        fontWeight: 600,
                        color: '#111827',
                      }}
                    >
                      {name}
                    </p>

                    {/* Email */}
                    <p
                      style={{
                        margin: '0 0 4px',
                        fontSize: '12px',
                        fontWeight: 600,
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                        color: '#9ca3af',
                      }}
                    >
                      Email
                    </p>
                    <p style={{ margin: '0 0 20px', fontSize: '16px' }}>
                      <a
                        href={`mailto:${email}`}
                        style={{
                          color: '#6366f1',
                          fontWeight: 600,
                          textDecoration: 'none',
                        }}
                      >
                        {email}
                      </a>
                    </p>

                    {/* Message */}
                    <p
                      style={{
                        margin: '0 0 8px',
                        fontSize: '12px',
                        fontWeight: 600,
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                        color: '#9ca3af',
                      }}
                    >
                      Message
                    </p>
                    <table
                      role="presentation"
                      width="100%"
                      cellPadding={0}
                      cellSpacing={0}
                    >
                      <tbody>
                        <tr>
                          <td
                            style={{
                              backgroundColor: '#f9fafb',
                              borderLeft: '4px solid #8b5cf6',
                              borderRadius: '8px',
                              padding: '16px 18px',
                              fontSize: '15px',
                              lineHeight: '23px',
                              color: '#374151',
                              whiteSpace: 'pre-wrap',
                            }}
                          >
                            {message}
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    {/* CTA */}
                    <table
                      role="presentation"
                      cellPadding={0}
                      cellSpacing={0}
                      style={{ margin: '28px 0 0' }}
                    >
                      <tbody>
                        <tr>
                          <td
                            style={{
                              borderRadius: '8px',
                              background:
                                'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                            }}
                          >
                            <a
                              href={`mailto:${email}`}
                              style={{
                                display: 'inline-block',
                                padding: '12px 28px',
                                fontSize: '15px',
                                fontWeight: 600,
                                color: '#ffffff',
                                textDecoration: 'none',
                              }}
                            >
                              Reply to {name}
                            </a>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>

                {/* Footer */}
                <tr>
                  <td
                    style={{
                      padding: '20px 40px',
                      borderTop: '1px solid #eef0f4',
                      backgroundColor: '#fafafb',
                    }}
                  >
                    <p
                      style={{
                        margin: 0,
                        fontSize: '12px',
                        lineHeight: '18px',
                        color: '#9ca3af',
                      }}
                    >
                      This message was sent from your portfolio contact form.
                      Just hit reply to respond directly.
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  );
}
