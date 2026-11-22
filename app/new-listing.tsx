import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ListingForm } from '../components/ListingForm';
import { Muted, Notice, Screen } from '../components/ui';
import { useStore } from '../lib/store';

export default function NewListingScreen() {
  const { createEvent } = useStore();
  const router = useRouter();
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <Screen max={640}>
        <Notice tone="ok" text="Submitted. Our team reviews every listing before it goes live. You can track its status on your profile." />
      </Screen>
    );
  }

  return (
    <Screen max={640}>
      <Muted>Share an audition, casting call, festival, competition, workshop or job. A team member reviews it before it is published.</Muted>
      <ListingForm
        submitLabel="Submit for review"
        onCancel={() => router.back()}
        onSubmit={async (v) => {
          const e = await createEvent(v, false);
          if (!e) setDone(true);
          return e;
        }}
      />
    </Screen>
  );
}
