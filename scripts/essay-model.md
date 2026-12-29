# Local writing grader

Use Node 22.18+ and a running Ollama installation with llama3.1:8b. Check availability with `ollama list`. With `npm run dev`, open /IELTS_web/writing/real-exam or /IELTS_web/writing/practice on localhost. The grading button is limited to loopback previews. No hosted grading endpoint is configured. Do not expose Ollama to the internet.

The local model receives the essay and question on an explicit button click. For Task 1 it also receives a sample answer where available. It cannot see charts. Its structured response supplies four whole-band estimates and English feedback. Display the equal-weight mean rounded to half bands. These are practice estimates. Sampling uses temperature zero and a fixed seed. Neither guarantees examiner agreement. The writing workflow's existing draft and account sync behavior is separate from grading.

Run `node scripts/check-essay.mjs` for input validation. For local evaluation pass a JSON file path containing an array of objects with task (1 or 2), prompt, text, optional reference and scores (four numbers ordered TA/TR, CC, LR, GRA). Keep private evaluation essays outside the repository. Inspect the number rejected as well as per-criterion errors. Use independent examiner marks across prompts, task types and bands for any accuracy claim. AI-generated labels can only check agreement with another model.

A public release needs an approved inference environment and validation on examiner-marked samples. Do not use these estimates for consequential decisions.

## Half-band acceptance check

Use Node 22.18+ and run `node scripts/check-essay.mjs /path/to/examples.json`. Provide overall `band`, criterion `scores`, or both for each response. The script computes the target overall from the four marks when the overall is missing. It exits unsuccessfully on any missing grade or any absolute error above 0.5, including individual criteria if labeled. Mean and maximum errors cover returned scores. Missing scores count against coverage. A passing run says nothing about unseen prompts.

To compare a specialist scorer, use the [Task 2 DeBERTa checkpoint](https://huggingface.co/star092304/ielts-writing-task2-debertav3base/tree/b8d5efd3e7c10e0c601478c46ba9e3e1fd698e76) outside the project. Keep config.json, tokenizer.json, model.safetensors and data/test_final.csv in their original structure. The evaluation uses Python 3.12, torch 2.7.1 CPU, transformers 4.53.3 and safetensors 0.8.0. Run `python scripts/evaluate-deberta.py /path/to/checkpoint /path/to/examples.json`. External examples require an overall band. This evaluation excludes range labels and uses seed 42 to select 64 exact overall scores. The published tokenizer emits no separator for ordinary pairs, so the scorer pools the whole sequence. Input is truncated at 512 tokens. Do not compare these test-set scores directly to independent human grading.

## Reproducible comparisons completed

The local Llama 3.1 8B prompt grader was checked against four official IELTS sample responses with published overall examiner bands. On Task 2 it predicted 4.0 versus 5.5 and 7.0 versus 7.5. On Task 1 it predicted 8.0 versus 6.0 and 5.0 versus 4.0. None fell within 0.5. These are only four samples and are not an exhaustive benchmark. The public scripts include Task 1 chart images, but the current local grader is text-only and does not receive those images.

The published DeBERTa Task 2 test file contains 491 rows, of which only 32 have exact overall labels. Labels such as “4.0 - 5.0”, “< 4” and “8 <=” were excluded. On a fixed seed-42 sample of 64 exact-label rows, 43 had completed at last check. The mid-run result was 32 of 43 within 0.5, MAE 0.64, maximum error 1.5. The local benchmark is still running. Use its final 64-row output before making any claim. This dataset/model is Task 2 only and its labels are from its dataset, not independent IELTS examiner marks.

Neither tested model meets a guaranteed ±0.5 requirement. A small model cannot guarantee that threshold. The cited academic checkpoints publish validation metrics around or above 0.9 MAE and their authors explicitly warn that independent-examiner agreement is unestablished. Obtain a larger authorized, examiner-scored benchmark spanning Task 1 and Task 2 and test criterion scores before making a precision claim.

The seed-20261229 256-row attempt was interrupted before its first reporting checkpoint because the CPU run was progressing too slowly. No metric is claimed from that attempt. The reproducible 64-row subset above is complete.
