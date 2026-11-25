import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, GlassCard, PageContainer, PageHeader } from '../components/ui';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <PageContainer size="sm">
      <GlassCard>
        <PageHeader
          title="404"
          highlight="Page Not Found"
          subtitle="The page you are looking for might have been removed, had its name changed, or is temporarily unavailable."
          align="center"
        />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Button variant="primary" onClick={() => navigate('/')}>
            Return to Home
          </Button>
        </div>
      </GlassCard>
    </PageContainer>
  );
};
