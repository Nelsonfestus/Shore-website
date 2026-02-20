import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    
    // Authenticate user (optional for public forms, but validates request)
    try {
      await base44.auth.isAuthenticated();
    } catch {
      // Allow unauthenticated users to submit contact forms
    }
    
    const { formData, formType } = await req.json();

    // Construct email body based on form data
    let emailBody = `
      <h2>New ${formType || 'Contact'} Form Submission</h2>
      <p><strong>Full Name:</strong> ${formData.fullName || 'N/A'}</p>
      <p><strong>Email:</strong> ${formData.email || 'N/A'}</p>
      <p><strong>Company:</strong> ${formData.company || 'N/A'}</p>
      <p><strong>Phone:</strong> ${formData.phone || 'N/A'}</p>
    `;

    // Add conditional fields based on form type
    if (formData.roleLevel) {
      emailBody += `<p><strong>Role/Interest:</strong> ${formData.roleLevel}</p>`;
    }
    if (formData.employeesAffected) {
      emailBody += `<p><strong>Employees Affected:</strong> ${formData.employeesAffected}</p>`;
    }
    if (formData.situation) {
      emailBody += `<p><strong>Situation:</strong> ${formData.situation}</p>`;
    }
    if (formData.transformationType) {
      emailBody += `<p><strong>Transformation Type:</strong> ${formData.transformationType}</p>`;
    }
    if (formData.message) {
      emailBody += `<p><strong>Message:</strong></p><p>${formData.message}</p>`;
    }

    emailBody += `
      <hr />
      <p><em>Submitted on: ${new Date().toLocaleString('es-MX', { timeZone: 'America/Mexico_City' })}</em></p>
    `;

    // Send all emails in parallel using service role
    await Promise.all([
      base44.asServiceRole.integrations.Core.SendEmail({
        to: 'info@shore.com.mx',
        subject: `New ${formType || 'Contact'} Form - ${formData.fullName}`,
        body: emailBody
      }),
      base44.asServiceRole.integrations.Core.SendEmail({
        to: 'alopez@shore.com.mx',
        subject: `CC: New ${formType || 'Contact'} Form - ${formData.fullName}`,
        body: emailBody
      }),
      base44.asServiceRole.integrations.Core.SendEmail({
        to: 'rosendo.martinez@shore.com.mx',
        subject: `CC: New ${formType || 'Contact'} Form - ${formData.fullName}`,
        body: emailBody
      })
    ]);

    return new Response(
      JSON.stringify({ success: true, message: 'Email sent successfully' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error sending email:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
});