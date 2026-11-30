'use client';
import { CheckCircle2, FilePlus2 } from 'lucide-react';
import { SubmissionResultProps } from '@app-types/ui';
import PortalButton from '@components/ui/portalButton';

const SubmissionResult: React.FC<SubmissionResultProps> = ({ payload, onStartNew }) => (
  <div className="animate-fadeIn mx-auto max-w-3xl py-6 text-center">
    <CheckCircle2 size={52} className="mx-auto text-green-600" />
    <h2 className="mt-3 text-xl font-semibold text-gray-900">Documents submitted</h2>
    <p className="mt-1 text-[13px] text-gray-600">This is a sandbox: nothing was sent anywhere.</p>
    <pre
      data-testid="submitted-data"
      className="mt-4 max-h-[28rem] overflow-auto rounded-sm bg-gray-900 p-4 text-left text-[11px] text-gray-100"
    >
      {JSON.stringify(payload, null, 2)}
    </pre>
    <div className="mt-5 flex justify-center">
      <PortalButton variant="orange" onClick={onStartNew} startIcon={<FilePlus2 size={14} />}>
        Start New Documents
      </PortalButton>
    </div>
  </div>
);

export default SubmissionResult;
