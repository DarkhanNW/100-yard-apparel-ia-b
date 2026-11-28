# Reflection: IA-B

## 1. What does Row Level Security do that hiding the key does not?
Essentially, RLS checks every request at the database, so anyone copying the publishable key can only do what policies allow. In this build, every request comes in as `anon`, which can only read `products` because that table has both a grant and a read policy. A curl on `orders` returned `42501 permission denied`, and with no write policies nobody can change anything. Therefore, it is safer than hiding the key because the key was never really secret, whereas RLS still holds when it is visible.

## 2. Your one computed field: why does it belong in the ViewModel instead of a column in the table?
The computed field is in the ViewModel so that it can be tested easily, since the ViewModel doesn't depend on any rendering. For example, I tested it in the Console for predict-then-run. Furthermore, it keeps the View simple, since it only shows the `stockStatus` it is given instead of having logic in the JSX. Lastly, `stockStatus` shouldn't be a column in `products` because it can simply be derived from `stock`.

## 3. A search with no matches came back `200` with an empty array. Why is that correct?
Basically, a Supabase select asks for rows matching a filter; if none match, the query still succeeded, so it returns an empty set with `200` instead of a `404`. My empty and not-found states check `rows.length === 0`, not the status code. Additionally, returning `[]` prevents information about restricted records from leaking, since rows hidden by RLS look the same as rows that don't exist.

## 4. Which of the four states was hardest to build, and what did you learn?
Building for errors is a lot harder because there are many types of errors, like being offline, a wrong key or a server error, and each has to end in a readable message with a working Retry. In contrast, empty, loading, and ready states are just single, expected outcomes on the happy path. I learned that coding for the unhappy path requires honesty: people will inevitably access the website in less than ideal circumstances.

## 5. Name the file holding each layer in your repo, and give one line each on what it does.
- **Model, `HomeModel.js`:** fetches the featured products from Supabase with a GET and throws on a bad response.
- **ViewModel, `HomeViewModel.js`:** the intermediary between the Model and the View, managing the UI state, the computed `stockStatus`, and `retry`.
- **View, `Home.js`:** handles the UI elements and interactions displayed to the user, one state at a time.

## 6. Name one thing that is worse about this build than your group's GC2 build, specifically.
Startup and load times are worse than GC2 because Babel compiles the JSX in the browser on every page load, on the local machine's single JavaScript thread, so nothing renders until it finishes. In contrast, GC2's front end was plain JS that the browser ran directly.