import React from 'react';
import { redirect } from 'next/navigation';

export default function DashboardIndex() {
  // Redirect to Valuation Engine for now as the main view
  redirect('/dashboard/valuation');
}
