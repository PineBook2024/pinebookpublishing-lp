// Each request starts before this helper runs. Resolve as soon as one destination
// confirms the lead, while the remaining requests continue in the browser.
export default function firstSuccessfulSubmission(requests) {
  return new Promise((resolve) => {
    let remaining = requests.length;

    if (remaining === 0) {
      resolve(false);
      return;
    }

    requests.forEach((request) => {
      Promise.resolve(request).then(
        (accepted) => {
          if (accepted) resolve(true);
          if (--remaining === 0) resolve(false);
        },
        (error) => {
          console.error("Lead destination failed:", error);
          if (--remaining === 0) resolve(false);
        }
      );
    });
  });
}
