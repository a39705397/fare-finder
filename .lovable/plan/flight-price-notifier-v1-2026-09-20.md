# Flight Price Notifier v1

## Build
- Create a responsive dark landing page at `/` with the supplied bilingual hero, exactly three feature cards, sign-in action, and copyright footer.
- Add separate email/password sign-in and sign-up pages, with immediate sign-in after registration as requested.
- Add a protected `/app` shell that greets the signed-in user by email, shows the bilingual milestone placeholder, and supports secure sign-out.
- Keep authentication limited to built-in user accounts; create no profile, subscription, or other custom data tables.

## Visual direction
- Near-black canvas with violet accents, restrained glow, fine borders, and crisp Inter typography.
- Use a route-map visual in the landing page so the product feels travel-specific without stock imagery.
- Add subtle entrance motion and reduced-motion support.

## Technical details
- Use Lovable Cloud email/password authentication with auto-confirm enabled for this v1.
- Protect `/app` with the generated client-side auth gate and clear cached private state during sign-out.
- Add unique metadata for every public content route and verify desktop and mobile layouts plus the auth flow states.
