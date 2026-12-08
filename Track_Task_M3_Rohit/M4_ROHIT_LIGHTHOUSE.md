# My Tasks Lighthouse results

My Tasks was audited locally at `http://localhost:8000/tasks.php` on December 8, 2026, with Lighthouse 13.5.0 in Chromium 158.

| Run | Time (CST) | Performance | Accessibility | Best Practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| Emulated desktop | 6:26 a.m. | 100 | 100 | 96 | 90 |
| Emulated mobile (Moto G Power, Slow 4G) | 6:28 a.m. | 100 | 100 | 96 | 90 |

The exported desktop and mobile reports show 24 passed accessibility audits and 10 items for manual review in each run. The scores cover the initial load of the task list. They do not cover the hosted build, an open task dialog, or full accessibility conformance.

Both reports flag browser console errors under Best Practices. The PDFs do not show the underlying messages. Check the DevTools Console after reloading My Tasks on the integrated build and record any repeatable application errors. The SEO report flags a missing meta description; the audited page is a signed-in task workspace.

Before submission, repeat the core flow on the deployed build and keep the original Lighthouse PDFs with the project documentation.
