/* =====================================================================
   ✏️ TUTOR GUIDE: AP CALCULUS BC (shown on tutor-math.html, tutors only)
   BC = everything in AB + the BC-only topics. The AB topics are already
   in tutor-apcalc.js (the "AP Calculus AB" tab), so this file covers the
   BC-only content of the College Board course:
     Unit 1 → CED 6.11–6.13   Unit 2 → CED 7.5, 7.9
     Unit 3 → CED 8.13, 9.1–9.6   Unit 4 → CED 9.7–9.9
     Unit 5 → CED 10.1–10.10   Unit 6 → CED 10.11–10.15
   Same format as the other tutor files (see the top of tutor-alg1.js).
   Visuals marked "CBV_..." are drawn at the bottom of this file.
   ===================================================================== */
(window.TUTOR_UNITS = window.TUTOR_UNITS || []).push(

/* ---------------- UNIT 1 ---------------- */
{ id: "cb-01", course: "AP Calculus BC", unit: 1, title: "BC Integration: By Parts, Partial Fractions & Improper Integrals", standards: "AP Calculus BC Unit 6 (6.11–6.13)",
  bigIdea: "BC adds three tools for integrals that basic u-substitution can’t handle. Integration by parts undoes the product rule. Partial fractions split a rational function into simpler fractions you can integrate as logs. Improper integrals have an infinite limit (or a function that blows up), so you replace the problem spot with a variable and take a limit.",
  tips: "<b>BC students also need all the AB topics</b> (limits, derivatives, u-sub, FTC, area, volume). If the question is an AB topic, switch to the “AP Calculus AB” tab. For integrals, have the student ask in order: <b>1) basic rule? 2) u-sub? 3) by parts? 4) partial fractions?</b> For by parts, LIATE (Logs, Inverse trig, Algebraic, Trig, Exponential) helps pick u: choose u from whichever comes first.",
  vocab: [
    ["integration by parts", "∫u dv = uv − ∫v du. It comes from the product rule."],
    ["LIATE", "Order for choosing u: Logarithmic, Inverse trig, Algebraic (polynomials), Trig, Exponential. Choose u from the earliest type."],
    ["tabular method", "A shortcut for by parts when u is a polynomial: differentiate u down to 0, integrate dv, multiply diagonally with alternating signs (+, −, +, …)."],
    ["partial fractions", "Split (px + q)/((x − a)(x − b)) into A/(x − a) + B/(x − b). Each piece integrates to a log. (AP BC uses only distinct linear factors.)"],
    ["improper integral", "An integral with an infinite bound or an infinite discontinuity. Rewrite as a limit."],
    ["converges / diverges", "Converges: the limit is a finite number. Diverges: the limit is infinite or doesn’t exist."],
    ["p-integral", "∫₁^∞ 1/xᵖ dx converges if p > 1 and diverges if p ≤ 1."]
  ],
  steps: [
    { name: "Integration by parts", list: ["Choose u (LIATE) and let dv be everything else (including dx).", "Find du (differentiate u) and v (integrate dv).", "Write uv − ∫v du.", "Integrate the new (easier) integral. Repeat by parts if needed.", "Add + C (or evaluate the bounds)."] },
    { name: "Partial fractions", list: ["Check that the top’s degree is less than the bottom’s (if not, divide first).", "Factor the bottom into linear factors.", "Write A/(factor 1) + B/(factor 2).", "Multiply through by the denominator. Plug in each root to find A and B quickly.", "Integrate each piece: ∫A/(x − a) dx = A ln|x − a|."] },
    { name: "Improper integrals", list: ["Find the problem spot (∞ bound or where the function blows up).", "Replace it with a letter b and write lim<sub>b→∞</sub> (or b → the bad point).", "Integrate normally and plug in the bounds.", "Take the limit. Finite → converges to that value. Infinite → diverges."] }
  ],
  examples: [
    { q: "Evaluate ∫ x eˣ dx.", steps: ["LIATE: x is Algebraic, eˣ is Exponential → u = x.", "u = x, du = dx; dv = eˣ dx, v = eˣ.", "∫x eˣ dx = x eˣ − ∫eˣ dx.", "= x eˣ − eˣ + C."], answer: "eˣ(x − 1) + C" },
    { q: "Evaluate ∫ ln x dx.", steps: ["Only one function, so let u = ln x and dv = dx.", "du = (1/x) dx; v = x.", "x ln x − ∫x · (1/x) dx = x ln x − ∫1 dx."], answer: "x ln x − x + C" },
    { q: "Evaluate ∫ 5/((x − 1)(x + 4)) dx.", steps: ["5/((x − 1)(x + 4)) = A/(x − 1) + B/(x + 4).", "5 = A(x + 4) + B(x − 1).", "x = 1: 5 = 5A → A = 1. x = −4: 5 = −5B → B = −1.", "∫[1/(x − 1) − 1/(x + 4)] dx = ln|x − 1| − ln|x + 4|."], answer: "ln|x − 1| − ln|x + 4| + C  ( = ln|(x − 1)/(x + 4)| + C )" },
    { q: "Does ∫₁^∞ 1/x² dx converge? If so, find its value.", steps: ["Infinite bound → lim<sub>b→∞</sub> ∫₁ᵇ x⁻² dx.", "Antiderivative: −1/x.", "[−1/b − (−1/1)] = 1 − 1/b.", "As b → ∞, 1/b → 0."], answer: "Converges to 1" }
  ],
  mistakes: [
    ["Picks u = eˣ in ∫x eˣ dx.", "“After one step, is the new integral easier or harder? Try LIATE.”"],
    ["Forgets the minus sign: uv + ∫v du.", "“It comes from the product rule. Write the formula first: uv MINUS ∫v du.”"],
    ["Writes ∞ into the antiderivative like a number.", "“Replace ∞ with b and take a limit. AP graders want the limit notation.”"],
    ["Says ∫₁^∞ 1/x dx converges because 1/x → 0.", "“The terms going to 0 isn’t enough. p = 1 here. What does the p-integral rule say?”"],
    ["Tries partial fractions when the top degree is too big.", "“Is the top’s degree smaller? If not, do long division first.”"]
  ],
  ask: ["Which technique did you try first? Why?", "Using LIATE, which part should be u?", "Is the new integral simpler than the original?", "Where is this integral improper?", "Is your limit a finite number?"],
  check: [
    { q: "∫ x cos x dx = ?", a: "x sin x + cos x + C" },
    { q: "∫₁^∞ 1/x³ dx converges or diverges?", a: "Converges (to 1/2), since p = 3 > 1" },
    { q: "Set up partial fractions for 1/(x(x − 2)).", a: "A/x + B/(x − 2), with A = −1/2, B = 1/2" }
  ],
  visual: "CBV_IMPROPER" },

/* ---------------- UNIT 2 ---------------- */
{ id: "cb-02", course: "AP Calculus BC", unit: 2, title: "Euler’s Method & Logistic Growth", standards: "AP Calculus BC Unit 7 (7.5, 7.9)",
  bigIdea: "Euler’s method estimates the solution of a differential equation by taking small straight-line steps, using the slope dy/dx at each point. Logistic growth models a population that grows quickly at first, then levels off at a carrying capacity L because of limited resources.",
  tips: "Euler’s method is easiest in a <b>table</b> with columns x, y, dy/dx, and Δy = (dy/dx)(Δx). Have the student fill one row at a time. For logistic questions, almost every answer comes from the equation itself: the carrying capacity is L and the population grows fastest at L/2.",
  vocab: [
    ["Euler’s method", "yₙ₊₁ = yₙ + (dy/dx at (xₙ, yₙ)) · Δx. Repeat for each step."],
    ["step size Δx (or h)", "How far you move in x each step. Smaller steps → better estimates."],
    ["over/underestimate", "If the solution is concave up, Euler’s tangent-line steps underestimate; concave down → overestimate."],
    ["logistic differential equation", "dP/dt = kP(1 − P/L), or dP/dt = kP(L − P)."],
    ["carrying capacity L", "The value P approaches as t → ∞ (if P starts between 0 and L, or above L)."],
    ["fastest growth", "At P = L/2, where dP/dt is the largest (an inflection point of P)."]
  ],
  steps: [
    { name: "Euler’s method", list: ["Make a table: x, y, dy/dx, Δy.", "Row 1: the starting point. Find dy/dx from the differential equation.", "Δy = (dy/dx)(Δx). New y = old y + Δy; new x = old x + Δx.", "Repeat until you reach the target x.", "The last y is the estimate."] },
    { name: "Logistic questions", list: ["Write it in the form dP/dt = kP(1 − P/L) to read L.", "Limit as t → ∞: P → L (if P(0) > 0).", "Fastest growth: P = L/2.", "Concavity: P is concave up below L/2 and concave down between L/2 and L."] }
  ],
  examples: [
    { q: "dy/dx = x + y, y(0) = 1. Use Euler’s method with two steps of size 0.5 to estimate y(1).", steps: ["Start (0, 1): dy/dx = 0 + 1 = 1. Δy = 1(0.5) = 0.5.", "New point: (0.5, 1.5).", "At (0.5, 1.5): dy/dx = 0.5 + 1.5 = 2. Δy = 2(0.5) = 1.", "New point: (1, 2.5)."], answer: "y(1) ≈ 2.5" },
    { q: "dP/dt = 0.4P(1 − P/600), P(0) = 50. Find lim<sub>t→∞</sub> P(t) and the population when it grows fastest.", steps: ["Logistic form with k = 0.4 and L = 600.", "Starting between 0 and 600 → P approaches 600.", "Fastest growth at L/2 = 300."], answer: "Limit 600; fastest growth when P = 300" },
    { q: "dP/dt = 2P − 0.01P². What is the carrying capacity?", steps: ["Factor: dP/dt = 2P(1 − 0.005P).", "0.005P = P/L → L = 1/0.005.", "Or set dP/dt = 0: P(2 − 0.01P) = 0 → P = 200."], answer: "L = 200" }
  ],
  mistakes: [
    ["Uses the slope at the NEW point to take the step.", "“Euler uses the slope where you are now, not where you’re going.”"],
    ["Adds dy/dx instead of (dy/dx)·Δx.", "“How far are you stepping in x? Multiply the slope by that.”"],
    ["Says fastest growth happens at L.", "“At L, is the population changing at all? dP/dt = 0 there.”"],
    ["Misreads L in dP/dt = kP(L − P).", "“Set dP/dt = 0. Which nonzero P makes it 0?”"]
  ],
  ask: ["What point are you at right now?", "What is the slope there?", "How much does y change in this step?", "What value makes dP/dt = 0?", "Is the solution curve concave up or down? Is your estimate too high or too low?"],
  check: [
    { q: "dy/dx = 2y, y(0) = 3, one Euler step of 0.1. Estimate y(0.1).", a: "3 + 6(0.1) = 3.6" },
    { q: "dP/dt = 3P(1 − P/80). Carrying capacity?", a: "80" },
    { q: "Same equation: P at fastest growth?", a: "40" }
  ],
  visual: "CBV_EULER" },

/* ---------------- UNIT 3 ---------------- */
{ id: "cb-03", course: "AP Calculus BC", unit: 3, title: "Arc Length, Parametric Equations & Vector-Valued Functions", standards: "AP Calculus BC Units 8–9 (8.13, 9.1–9.6)",
  bigIdea: "Parametric equations describe a path with x(t) and y(t), like the position of a moving object over time. You can find slopes (dy/dx = (dy/dt)/(dx/dt)), concavity, speed, and distance traveled. Vector-valued functions are the same idea written as ⟨x(t), y(t)⟩, with velocity and acceleration vectors.",
  tips: "Have the student write a mini “dictionary” at the top: <b>position ⟨x, y⟩ → velocity ⟨x′, y′⟩ → acceleration ⟨x″, y″⟩; speed = √(x′² + y′²); distance = ∫ speed dt.</b> Most free-response parametric questions just ask for one of these. The second derivative d²y/dx² is the trap (see the steps).",
  vocab: [
    ["parametric equations", "x = x(t), y = y(t). t is the parameter (often time)."],
    ["dy/dx (parametric)", "(dy/dt) / (dx/dt)."],
    ["d²y/dx² (parametric)", "[d/dt (dy/dx)] / (dx/dt). Differentiate the slope with respect to t, then divide by dx/dt again."],
    ["vector-valued function", "r(t) = ⟨x(t), y(t)⟩. Velocity v(t) = r′(t), acceleration a(t) = v′(t)."],
    ["speed", "|v(t)| = √((dx/dt)² + (dy/dt)²)."],
    ["distance traveled (arc length)", "∫ₐᵇ √((dx/dt)² + (dy/dt)²) dt. For y = f(x): ∫ₐᵇ √(1 + (f′(x))²) dx."],
    ["horizontal / vertical tangent", "Horizontal: dy/dt = 0 (and dx/dt ≠ 0). Vertical: dx/dt = 0 (and dy/dt ≠ 0)."],
    ["position from velocity", "x(b) = x(a) + ∫ₐᵇ x′(t) dt (same for y)."]
  ],
  steps: [
    { name: "Parametric slope and concavity", list: ["Find dx/dt and dy/dt.", "dy/dx = (dy/dt)/(dx/dt). Plug in t if asked for a value.", "For d²y/dx²: differentiate the dy/dx expression with respect to t.", "Divide that by dx/dt.", "Sign of d²y/dx²: positive → concave up."] },
    { name: "Motion of a particle (vectors)", list: ["Velocity: differentiate each component.", "Speed: √(x′² + y′²) at the time asked.", "Position at a later time: starting position + ∫ of each velocity component.", "Total distance: ∫ speed dt (usually with a calculator)."] }
  ],
  examples: [
    { q: "x = t², y = t³ − 3t. Find dy/dx at t = 2.", steps: ["dx/dt = 2t; dy/dt = 3t² − 3.", "dy/dx = (3t² − 3)/(2t).", "At t = 2: (12 − 3)/4."], answer: "9/4" },
    { q: "Same curve: find d²y/dx² in terms of t.", steps: ["dy/dx = (3t² − 3)/(2t) = (3/2)t − (3/2)t⁻¹.", "d/dt (dy/dx) = 3/2 + (3/2)t⁻² = (3/2)(1 + 1/t²).", "Divide by dx/dt = 2t."], answer: "d²y/dx² = (3/4)(1 + 1/t²)/t = 3(t² + 1)/(4t³)" },
    { q: "A particle has v(t) = ⟨2t, eᵗ⟩ and r(0) = ⟨1, 3⟩. Find r(1) and the speed at t = 1.", steps: ["x(1) = 1 + ∫₀¹ 2t dt = 1 + 1 = 2.", "y(1) = 3 + ∫₀¹ eᵗ dt = 3 + (e − 1) = 2 + e.", "Speed at 1: √(2² + e²) = √(4 + e²)."], answer: "r(1) = ⟨2, 2 + e⟩; speed = √(4 + e²) ≈ 3.375" },
    { q: "Set up the arc length of y = x^(3/2) from x = 0 to 4.", steps: ["y′ = (3/2)x^(1/2), so (y′)² = (9/4)x.", "L = ∫₀⁴ √(1 + (9/4)x) dx.", "u-sub: (4/9)(2/3)(1 + 9x/4)^(3/2) from 0 to 4 = (8/27)(10^(3/2) − 1)."], answer: "L = (8/27)(10√10 − 1) ≈ 9.07" }
  ],
  mistakes: [
    ["Computes d²y/dx² as (d²y/dt²)/(d²x/dt²).", "“Second derivative = derivative of the SLOPE with respect to t, divided by dx/dt.”"],
    ["Forgets the starting position.", "“∫ v dt is the CHANGE in position. Where did it start?”"],
    ["Uses speed = x′ + y′.", "“Speed is the length of the velocity vector. Pythagorean theorem!”"],
    ["Says horizontal tangent where dx/dt = 0.", "“Slope = dy/dt over dx/dt. For slope 0, which one must be 0?”"]
  ],
  ask: ["What do x and y each depend on?", "Which derivative goes on top?", "Are you being asked for velocity, speed, or distance?", "Where did the particle start?", "Did you divide by dx/dt again for the second derivative?"],
  check: [
    { q: "x = 3t, y = t². dy/dx?", a: "2t/3" },
    { q: "Speed if v = ⟨3, 4⟩?", a: "5" },
    { q: "Formula for distance traveled from t = a to b?", a: "∫ √(x′² + y′²) dt" }
  ],
  visual: "CBV_PARAM" },

/* ---------------- UNIT 4 ---------------- */
{ id: "cb-04", course: "AP Calculus BC", unit: 4, title: "Polar Curves: Slopes & Area", standards: "AP Calculus BC Unit 9 (9.7–9.9)",
  bigIdea: "In polar form, r = f(θ) tells how far a point is from the origin at each angle. To find slopes, convert to parametric equations (x = r cos θ, y = r sin θ). To find area, add up thin “pizza slices”: A = ½∫r² dθ.",
  tips: "Graph the polar curve on a calculator first (polar mode) so the student can SEE which θ-values trace the region. For the area between two curves, it’s <b>½∫(R² − r²) dθ</b> (outer squared minus inner squared), not ½∫(R − r)² dθ.",
  vocab: [
    ["polar curve", "r = f(θ). Example: r = 2 + 2cos θ (cardioid), r = 3 sin 2θ (4-petal rose)."],
    ["polar → parametric", "x = r cos θ = f(θ) cos θ;  y = r sin θ = f(θ) sin θ."],
    ["slope dy/dx", "(dy/dθ)/(dx/dθ)."],
    ["area of a polar region", "A = ½∫ₐᵇ r² dθ."],
    ["area between polar curves", "A = ½∫ₐᵇ (R² − r²) dθ, where R is the outer curve."],
    ["dr/dθ", "Sign tells if the point is moving away from (+) or toward (−) the origin (when r > 0)."]
  ],
  steps: [
    { name: "Polar area", list: ["Graph the curve and shade the region.", "Find the θ-values where the region starts and ends (often where r = 0 or the curves intersect).", "Set up ½∫ r² dθ (or ½∫(R² − r²) dθ).", "Evaluate (calculator allowed on calc-active parts).", "Use symmetry to simplify if helpful."] },
    { name: "Polar slope", list: ["Write x = r cos θ and y = r sin θ with r = f(θ).", "Differentiate each with respect to θ (product rule!).", "dy/dx = (dy/dθ)/(dx/dθ).", "Plug in the θ-value."] }
  ],
  examples: [
    { q: "Find the area inside one petal of r = 3 sin 2θ.", steps: ["One petal: from θ = 0 to π/2 (r = 0 at both).", "A = ½∫₀^(π/2) 9 sin²(2θ) dθ.", "sin²(2θ) = (1 − cos 4θ)/2.", "A = (9/4)∫₀^(π/2) (1 − cos 4θ) dθ = (9/4)(π/2)."], answer: "9π/8" },
    { q: "Find dy/dx for r = 1 + cos θ at θ = π/2.", steps: ["x = (1 + cos θ)cos θ = cos θ + cos²θ;  y = (1 + cos θ)sin θ = sin θ + sin θ cos θ.", "dx/dθ = −sin θ − 2 cos θ sin θ.  At π/2: −1 − 0 = −1.", "dy/dθ = cos θ + cos²θ − sin²θ.  At π/2: 0 + 0 − 1 = −1.", "dy/dx = (−1)/(−1)."], answer: "1" },
    { q: "Find the area inside r = 2 + 2cos θ and outside r = 3.", steps: ["Intersections: 2 + 2cos θ = 3 → cos θ = 1/2 → θ = ±π/3.", "Outer R = 2 + 2cos θ, inner r = 3.", "A = ½∫ from −π/3 to π/3 of [(2 + 2cos θ)² − 9] dθ.", "Expand and integrate (or use a calculator): ½(9√3 − 2π)."], answer: "A = (9√3 − 2π)/2 ≈ 4.65" }
  ],
  mistakes: [
    ["Forgets the ½ in the area formula.", "“Each slice is a sector of a circle: ½r²θ. Where’s your ½?”"],
    ["Uses (R − r)² for the area between curves.", "“Outer slice area minus inner slice area: R² − r².”"],
    ["Uses dr/dθ as the slope.", "“dr/dθ is how r changes, not the slope of the graph. Convert to x and y.”"],
    ["Wrong bounds, covering a petal twice.", "“Where does r start and end at 0 for one petal? Check on the graph.”"]
  ],
  ask: ["Can you graph it first?", "Which θ-values start and end the region?", "Which curve is outside?", "Did you square r?", "Are you being asked for slope (dy/dx) or how r changes (dr/dθ)?"],
  check: [
    { q: "Area inside r = 2 (full circle) by the polar formula?", a: "½∫₀^(2π) 4 dθ = 4π" },
    { q: "x in terms of θ for r = f(θ)?", a: "x = f(θ) cos θ" },
    { q: "Area between curves formula?", a: "½∫(R² − r²) dθ" }
  ],
  visual: "CBV_POLAR" },

/* ---------------- UNIT 5 ---------------- */
{ id: "cb-05", course: "AP Calculus BC", unit: 5, title: "Infinite Series: Convergence Tests", standards: "AP Calculus BC Unit 10 (10.1–10.10)",
  bigIdea: "An infinite series adds infinitely many terms. Sometimes the total settles to a finite number (converges), and sometimes it doesn’t (diverges). Each convergence test is a tool for a certain shape of series. The skill is recognizing the shape and picking the right test, then stating the test’s conditions clearly.",
  tips: "Give the student a <b>decision order</b>: 1) nth-term test (if terms don’t go to 0 → diverges), 2) geometric? 3) p-series? 4) alternating? 5) looks like a p-series or geometric → comparison or limit comparison, 6) factorials or nth powers → ratio test, 7) easy to integrate → integral test. On the AP exam, they must <b>name the test and check its conditions</b> to earn points.",
  vocab: [
    ["nth-term test", "If lim aₙ ≠ 0, the series diverges. (If the limit IS 0, this test tells you nothing!)"],
    ["geometric series", "Σ a·rⁿ converges if |r| < 1, to a/(1 − r) (a = first term)."],
    ["p-series", "Σ 1/nᵖ converges if p > 1, diverges if p ≤ 1. Harmonic series Σ 1/n diverges."],
    ["integral test", "If f is positive, continuous, decreasing: Σ f(n) and ∫₁^∞ f(x) dx both converge or both diverge."],
    ["direct comparison", "0 ≤ aₙ ≤ bₙ: if Σbₙ converges, Σaₙ converges. If Σaₙ diverges, Σbₙ diverges."],
    ["limit comparison", "If lim aₙ/bₙ = c with 0 < c < ∞, both series do the same thing."],
    ["alternating series test", "Σ(−1)ⁿbₙ converges if bₙ decreases and lim bₙ = 0."],
    ["ratio test", "L = lim |aₙ₊₁/aₙ|. L < 1 converges absolutely; L > 1 diverges; L = 1 inconclusive."],
    ["absolute vs. conditional", "Absolute: Σ|aₙ| converges. Conditional: Σaₙ converges but Σ|aₙ| diverges (like the alternating harmonic series)."],
    ["alternating series error bound", "The error after stopping is at most the first unused term: |S − Sₙ| ≤ bₙ₊₁."]
  ],
  steps: [
    { name: "Choosing a test", list: ["Do the terms go to 0? If not → diverges (nth-term test).", "Constant ratio? → geometric.", "1/nᵖ form? → p-series.", "Has (−1)ⁿ? → alternating series test (then check absolute convergence).", "Has n! or (something)ⁿ? → ratio test.", "Looks like a known series for large n? → (limit) comparison."] },
    { name: "Writing it for AP credit", list: ["Name the test.", "Show the conditions are met (positive, decreasing, limit = 0, etc.).", "Show the limit or comparison work.", "State the conclusion: “Therefore the series converges/diverges by the ___ test.”"] }
  ],
  examples: [
    { q: "Does Σ n/(2n + 1) converge?", steps: ["Nth-term test: lim n/(2n + 1) = 1/2.", "1/2 ≠ 0."], answer: "Diverges by the nth-term test." },
    { q: "Does Σ (n = 1 to ∞) 3ⁿ/n! converge?", steps: ["Factorial → ratio test.", "aₙ₊₁/aₙ = [3ⁿ⁺¹/(n + 1)!] · [n!/3ⁿ] = 3/(n + 1).", "lim 3/(n + 1) = 0.", "0 < 1."], answer: "Converges (absolutely) by the ratio test." },
    { q: "Does Σ (−1)ⁿ⁺¹/n converge absolutely, conditionally, or diverge?", steps: ["Alternating: bₙ = 1/n is decreasing and → 0, so it converges (AST).", "Absolute values: Σ 1/n is the harmonic series (p = 1) → diverges.", "Converges, but not absolutely."], answer: "Converges conditionally." },
    { q: "Does Σ 1/(n² + 5) converge?", steps: ["For large n it looks like 1/n².", "Direct comparison: 0 < 1/(n² + 5) < 1/n² for all n ≥ 1.", "Σ 1/n² is a p-series with p = 2 > 1 → converges."], answer: "Converges by direct comparison with Σ 1/n²." }
  ],
  mistakes: [
    ["Says “terms → 0, so it converges.”", "“Look at Σ 1/n. Terms go to 0, but it diverges. The nth-term test can only prove divergence.”"],
    ["Says the ratio test proves convergence when L = 1.", "“L = 1 means the test can’t decide. Try another test.”"],
    ["Compares in the wrong direction.", "“Smaller than a convergent series → converges. Smaller than a divergent one tells you nothing.”"],
    ["Doesn’t state conditions for the AST or integral test.", "“AP needs: decreasing AND limit 0 (and positive for the integral test). Write them.”"],
    ["Uses the wrong first term for a geometric sum.", "“Plug in the starting n. What is the actual first term?”"]
  ],
  ask: ["What happens to the terms as n gets large?", "Which known series does this look like for large n?", "Is there a factorial or an nth power?", "Did you check every condition of the test?", "Converges absolutely or conditionally?"],
  check: [
    { q: "Σ 1/√n converges or diverges?", a: "Diverges (p-series, p = 1/2 ≤ 1)" },
    { q: "Sum of Σ (n = 0 to ∞) (2/3)ⁿ?", a: "1/(1 − 2/3) = 3" },
    { q: "Ratio test gives L = 1. Conclusion?", a: "Inconclusive. Use a different test." }
  ],
  visual: "CBV_SERIES" },

/* ---------------- UNIT 6 ---------------- */
{ id: "cb-06", course: "AP Calculus BC", unit: 6, title: "Taylor & Power Series: Polynomials, Error Bounds & Interval of Convergence", standards: "AP Calculus BC Unit 10 (10.11–10.15)",
  bigIdea: "A Taylor polynomial is a polynomial built to match a function’s value and derivatives at one point, so it approximates the function nearby. Adding infinitely many terms gives a Taylor series, which (on its interval of convergence) equals the function. Error bounds tell how far off an approximation could be.",
  tips: "Have the student memorize four Maclaurin series: <b>eˣ, sin x, cos x, and 1/(1 − x)</b>. Most AP questions build new series from these by substituting (replace x with −x², etc.), multiplying by x, differentiating, or integrating. Remind them that interval questions must <b>check both endpoints</b> separately.",
  vocab: [
    ["Taylor polynomial (degree n) about x = a", "Pₙ(x) = f(a) + f′(a)(x − a) + f″(a)(x − a)²/2! + … + f⁽ⁿ⁾(a)(x − a)ⁿ/n!."],
    ["Maclaurin series", "A Taylor series centered at a = 0."],
    ["eˣ", "1 + x + x²/2! + x³/3! + …  (all x)"],
    ["sin x", "x − x³/3! + x⁵/5! − …  (all x)"],
    ["cos x", "1 − x²/2! + x⁴/4! − …  (all x)"],
    ["1/(1 − x)", "1 + x + x² + x³ + …  (−1 < x < 1)"],
    ["radius of convergence R", "The series converges for |x − a| < R. Find it with the ratio test."],
    ["interval of convergence", "The x-values where the series converges. Check each endpoint separately."],
    ["Lagrange error bound", "|f(x) − Pₙ(x)| ≤ M|x − a|ⁿ⁺¹/(n + 1)!, where M ≥ max |f⁽ⁿ⁺¹⁾| between a and x."]
  ],
  steps: [
    { name: "Building a Taylor polynomial", list: ["Make a table: n, f⁽ⁿ⁾(x), f⁽ⁿ⁾(a).", "Each term = f⁽ⁿ⁾(a)/n! · (x − a)ⁿ.", "Write the terms up to the degree asked.", "Shortcut: if it’s based on a known series, substitute instead of differentiating."] },
    { name: "Interval of convergence", list: ["Ratio test: lim |aₙ₊₁/aₙ|, keep x in it.", "Set the result < 1 and solve for x → open interval and radius.", "Plug in each endpoint and test that series separately (p-series, AST, nth-term…).", "Write the interval with the right brackets."] },
    { name: "Lagrange error bound", list: ["Identify n (degree used) and the next derivative f⁽ⁿ⁺¹⁾.", "Find M: the biggest |f⁽ⁿ⁺¹⁾| on the interval between a and x (often given).", "Error ≤ M|x − a|ⁿ⁺¹/(n + 1)!."] }
  ],
  examples: [
    { q: "Find the 3rd-degree Taylor polynomial for f(x) = ln x about x = 1.", steps: ["f(1) = 0.  f′ = 1/x → 1.  f″ = −1/x² → −1.  f‴ = 2/x³ → 2.", "P₃ = 0 + 1(x − 1) + (−1)(x − 1)²/2! + 2(x − 1)³/3!.", "Simplify the coefficients: −1/2 and 2/6 = 1/3."], answer: "P₃(x) = (x − 1) − (x − 1)²/2 + (x − 1)³/3" },
    { q: "Write the first four nonzero terms of the Maclaurin series for x·e^(−x²).", steps: ["eᵘ = 1 + u + u²/2! + u³/3! + …", "Let u = −x²: 1 − x² + x⁴/2 − x⁶/6 + …", "Multiply by x."], answer: "x − x³ + x⁵/2 − x⁷/6 + …" },
    { q: "Find the interval of convergence of Σ (n = 1 to ∞) (x − 3)ⁿ/(n·2ⁿ).", steps: ["Ratio: |(x − 3)ⁿ⁺¹/((n + 1)2ⁿ⁺¹)| · |n·2ⁿ/(x − 3)ⁿ| = |x − 3|/2 · n/(n + 1) → |x − 3|/2.", "|x − 3|/2 < 1 → 1 < x < 5. Radius 2.", "x = 5: Σ 1/n (harmonic) → diverges.", "x = 1: Σ (−1)ⁿ/n → converges by AST."], answer: "[1, 5)" },
    { q: "Use P₂ for eˣ at 0 to estimate e^0.1 and bound the error (use M = 1.2 for e^x on [0, 0.1]).", steps: ["P₂(0.1) = 1 + 0.1 + 0.01/2 = 1.105.", "Error ≤ M|x|³/3! = 1.2(0.001)/6.", "= 0.0002."], answer: "e^0.1 ≈ 1.105, error ≤ 0.0002" }
  ],
  mistakes: [
    ["Forgets to divide by n!.", "“The coefficient is f⁽ⁿ⁾(a) divided by n factorial.”"],
    ["Doesn’t check endpoints.", "“The ratio test gives L = 1 at the endpoints, so it can’t decide there. Test each one.”"],
    ["Uses the nth derivative in the Lagrange bound.", "“The error uses the NEXT derivative, n + 1.”"],
    ["Differentiates five times instead of substituting.", "“Does this look like a series you already know? Can you plug something in for x?”"],
    ["Writes (x − a)ⁿ as xⁿ − aⁿ.", "“Keep it as (x − 1)ⁿ. Don’t expand.”"]
  ],
  ask: ["Which known series does this come from?", "What is the center a?", "How many terms (or what degree) do you need?", "Did you check both endpoints?", "Which derivative goes in the error bound?"],
  check: [
    { q: "First 3 nonzero terms of sin(2x)?", a: "2x − (8x³)/6 + (32x⁵)/120 = 2x − 4x³/3 + 4x⁵/15" },
    { q: "Coefficient of x⁴ in the Maclaurin series for cos x?", a: "1/24" },
    { q: "Interval of convergence for Σ xⁿ?", a: "(−1, 1)" }
  ],
  visual: "CBV_TAYLOR" }
);

/* ===== AP Calculus BC visuals ===== */
(function () {
  const G = window.TGA; if (!G) return;
  const t = (x, y, s, o) => `<text x="${x}" y="${y}" font-size="${(o && o.fs) || 12}" text-anchor="${(o && o.a) || "middle"}" font-weight="${o && o.b ? 700 : 400}" fill="${(o && o.c) || "#333"}">${s}</text>`;
  const note = s => `<p style="text-align:center;margin:6px 0 0;font-size:.9rem">${s}</p>`;
  const PINK = "#e8368f", ORANGE = "#e08a00", GREEN = "#1aa36f", PURPLE = "#8a54e0", BLUE = "#2b7de9";
  const path = (X, Y, f, a, b, c, w) => { let d = ""; for (let i = 0; i <= 200; i++) { const s = a + (b - a) * i / 200, p = f(s); d += (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}"/>`; };

  /* partial sums of 1/n² and 1/n */
  const series = (() => {
    let s1 = 0, s2 = 0; const p1 = [], p2 = [];
    for (let n = 1; n <= 12; n++) { s1 += 1 / (n * n); s2 += 1 / n; p1.push([n, s1, "", BLUE]); p2.push([n, s2, "", PINK]); }
    return G.graph({ x: [0, 13], y: [0, 4], step: 2, pts: p1.concat(p2), lines: [[0, Math.PI * Math.PI / 6, 13, Math.PI * Math.PI / 6, GREEN]],
      shade: [(X, Y) => t(X(12.8), Y(3.1) - 8, "Σ 1/n keeps growing", { a: "end", b: 1, fs: 11, c: PINK }) + t(X(12.8), Y(0.8), "Σ 1/n² levels off ≈ 1.645", { a: "end", b: 1, fs: 11, c: BLUE })], alt: "partial sums of the harmonic series grow without bound while partial sums of 1 over n squared level off" }) + note("Both have terms that go to 0, but only Σ 1/n² (p = 2) converges. Σ 1/n (p = 1) diverges.");
  })();

  const V = {
    CBV_IMPROPER: G.graph({ x: [0, 8], y: [0, 1.4], step: 2, fns: [{ f: x => (x > 0.8 ? 1 / (x * x) : NaN), label: "y = 1/x²", lx: 2.4 }],
      shade: [(X, Y) => { let p = `M${X(1)} ${Y(0)}`; for (let i = 0; i <= 80; i++) { const x = 1 + 7 * i / 80; p += `L${X(x)} ${Y(1 / (x * x))}`; } return `<path d="${p}L${X(8)} ${Y(0)}Z" fill="#2b7de933"/>` + t(X(4.5), Y(0.5), "area from 1 to ∞ = 1", { b: 1, c: BLUE }); }], alt: "area under 1 over x squared from 1 to infinity" }) + note("An infinitely long region can still have a finite area: lim<sub>b→∞</sub> (1 − 1/b) = 1."),
    CBV_EULER: G.graph({ x: [-0.1, 1.2], y: [0, 4], step: 1, fns: [{ f: x => 2 * Math.exp(x) - x - 1, label: "exact: y(1) ≈ 3.44", lx: 1.05 }], lines: [[0, 1, 0.5, 1.5, PINK], [0.5, 1.5, 1, 2.5, PINK]], pts: [[0, 1, "(0, 1)"], [0.5, 1.5, "", PINK], [1, 2.5, "Euler: 2.5", PINK]], alt: "Euler's method steps under the exact solution curve" }) + note("dy/dx = x + y, y(0) = 1, Δx = 0.5. The curve is concave up, so the Euler steps (pink) underestimate."),
    CBV_PARAM: G.graph({ x: [-1, 5], y: [-3, 3], step: 1, shade: [(X, Y) => path(X, Y, s => [s * s, s * s * s - 3 * s], -2, 2, BLUE) + `<line x1="${X(4)}" y1="${Y(2)}" x2="${X(4.4)}" y2="${Y(2 + 0.4 * 2.25)}" stroke="${PINK}" stroke-width="3"/>` + t(X(3.8), Y(2.6), "t = 2: slope 9/4", { a: "end", b: 1, fs: 11, c: PINK }) + t(X(0.2), Y(-2.6), "x = t², y = t³ − 3t,  −2 ≤ t ≤ 2", { a: "start", fs: 11 })], pts: [[4, 2, "(4, 2)"], [1, -2, "t = 1", ORANGE], [1, 2, "t = −1", ORANGE]], alt: "parametric curve x = t squared, y = t cubed minus 3t" }) + note("Horizontal tangents where dy/dt = 0 (t = ±1)."),
    CBV_POLAR: G.graph({ x: [-3.5, 3.5], y: [-3.5, 3.5], step: 1, shade: [(X, Y) => { let d = `M${X(0)} ${Y(0)}`; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI / 2, r = 3 * Math.sin(2 * a); d += `L${X(r * Math.cos(a))} ${Y(r * Math.sin(a))}`; } return `<path d="${d}Z" fill="#e8368f33"/>` + path(X, Y, a => { const r = 3 * Math.sin(2 * a); return [r * Math.cos(a), r * Math.sin(a)]; }, 0, 2 * Math.PI, BLUE) + t(X(1.5), Y(1.5), "one petal", { b: 1, fs: 11, c: PINK }) + t(X(-3.3), Y(-3.1), "r = 3 sin 2θ", { a: "start", b: 1, c: BLUE }); }], alt: "four petal rose with one petal shaded" }) + note("One petal is traced from θ = 0 to θ = π/2. Area = ½∫₀^(π/2) (3 sin 2θ)² dθ = 9π/8."),
    CBV_SERIES: series,
    CBV_TAYLOR: G.graph({ x: [-6, 6], y: [-3, 3], step: 2, fns: [{ f: Math.sin, c: "#222", label: "sin x", lx: 5.6 }, { f: x => x, c: PINK, label: "P₁", lx: 2.6 }, { f: x => x - x ** 3 / 6, c: ORANGE, label: "P₃", lx: -2.9 }, { f: x => x - x ** 3 / 6 + x ** 5 / 120, c: GREEN, label: "P₅", lx: 3.9 }, { f: x => x - x ** 3 / 6 + x ** 5 / 120 - x ** 7 / 5040, c: PURPLE, label: "P₇", lx: -4.4 }], alt: "Taylor polynomials hugging the sine curve" }) + note("Each higher-degree Taylor polynomial for sin x matches the curve over a wider interval around x = 0.")
  };
  (window.TUTOR_UNITS || []).forEach(u => { if (u.course === "AP Calculus BC" && V[u.visual]) u.visual = V[u.visual]; });
})();
