import Float "mo:core/Float";
import List "mo:core/List";
import ActivityTypes "../types/activities";
import PatternTypes "../types/patterns";

module {
  let ninety_days_ns : Nat64 = 90 * 24 * 3600 * 1_000_000_000;

  func make_insight(
    seed : Nat,
    user_principal : Text,
    org_id : ?Text,
    pattern_type : PatternTypes.PatternType,
    description : Text,
    related_ids : [Text],
    suggested_actions : [Text],
    confidence : Float,
    now : Nat64,
    win_start : Text,
    win_end : Text,
  ) : PatternTypes.PatternInsight {
    { id = "insight-" # debug_show(seed) # "-" # debug_show(now); user_principal; org_id; pattern_type; description;
      time_window_start = win_start; time_window_end = win_end;
      related_activity_ids = related_ids; suggested_actions; confidence_score = confidence; created_at = now }
  };

  // Scan activities for a user and produce PatternInsight records.
  public func detect_patterns(
    user_principal : Text,
    org_id : ?Text,
    activities : [ActivityTypes.RDActivity],
    now : Nat64,
  ) : [PatternTypes.PatternInsight] {
    let results = List.empty<PatternTypes.PatternInsight>();
    var seed : Nat = 0;
    let win_end   = now;
    let win_start = if (now >= ninety_days_ns) { now - ninety_days_ns } else { 0 };
    let prev_start = if (win_start >= ninety_days_ns) { win_start - ninety_days_ns } else { 0 };
    let cur_acts  = activities.filter(func a { a.created_at >= win_start  and a.created_at <= win_end });
    let prev_acts = activities.filter(func a { a.created_at >= prev_start and a.created_at < win_start });

    // 1. Hours Trend
    let cur_h  = cur_acts.foldLeft<ActivityTypes.RDActivity, Float>(0.0, func(acc, a) { acc + a.hours_spent });
    let prev_h = prev_acts.foldLeft<ActivityTypes.RDActivity, Float>(0.0, func(acc, a) { acc + a.hours_spent });
    if (prev_h > 0.0) {
      let delta = (cur_h - prev_h) / prev_h;
      if (delta > 0.40 or delta < -0.40) {
        seed += 1;
        let dir = if (delta > 0.0) { "up" } else { "down" };
        results.add(make_insight(seed, user_principal, org_id, #hours_trend,
          "R&D hours " # dir # " " # debug_show(Float.abs(delta) * 100.0) # "% vs prior 90-day window (" # debug_show(prev_h) # " -> " # debug_show(cur_h) # " hrs).",
          cur_acts.map<ActivityTypes.RDActivity, Text>(func a { a.id }),
          ["Review activities driving the surge.", "Update annual QRE estimate.", "Consider enrolling in additional programs."],
          Float.min(Float.abs(delta), 1.0), now, debug_show(win_start), debug_show(win_end)));
      };
    };

    // 2. Vague Descriptions
    let vague = activities.filter(func a { a.description.size() < 100 });
    let total = activities.size();
    if (total > 0 and vague.size() * 100 / total > 30) {
      seed += 1;
      results.add(make_insight(seed, user_principal, org_id, #vague_descriptions,
        debug_show(vague.size()) # " of " # debug_show(total) # " activities have descriptions under 100 chars. High IRS audit risk.",
        vague.map<ActivityTypes.RDActivity, Text>(func a { a.id }),
        ["Expand each description to 150+ words.", "Add technical detail and re-run AI analysis.", "Attach Experiment records for corroboration."],
        vague.size().toFloat() / Float.max(total.toFloat(), 1.0),
        now, debug_show(prev_start), debug_show(win_end)));
    };

    // 3. Likely Missed
    let approved_ml = activities.filter(func a {
      a.status == #approved and a.tags.any(func t { t == "ML/AI Research" or t == "Blockchain/Web3 R&D" })
    });
    if (approved_ml.size() >= 3) {
      seed += 1;
      results.add(make_insight(seed, user_principal, org_id, #likely_missed,
        "You have " # debug_show(approved_ml.size()) # " approved ML/Blockchain activities. Likely missed: model benchmarking, data pipeline uncertainty analysis.",
        approved_ml.map<ActivityTypes.RDActivity, Text>(func a { a.id }),
        ["Log benchmarking/evaluation work.", "Review experiment log for data pipeline R&D.", "Use Retroactive Capture to surface more work."],
        0.75, now, debug_show(win_start), debug_show(win_end)));
    };

    // 4. High Scrutiny
    let scrutiny = activities.filter(func a { a.quantum_adjusted_score < 60.0 and a.hours_spent > 100.0 });
    if (scrutiny.size() > 0) {
      seed += 1;
      results.add(make_insight(seed, user_principal, org_id, #high_scrutiny,
        debug_show(scrutiny.size()) # " activities: score < 60 AND hours > 100. High decoherence/IRS scrutiny risk.",
        scrutiny.map<ActivityTypes.RDActivity, Text>(func a { a.id }),
        ["Improve descriptions with hypothesis, steps, outcome.", "Split large hour blocks into discrete phases.", "Gather contemporaneous records (commits, emails)."],
        0.9, now, debug_show(win_start), debug_show(win_end)));
    };

    // 5. Credential Gap
    let algo = activities.filter(func a {
      a.tags.any(func t { t == "Algorithm Design" or t == "ML/AI Research" })
    });
    let has_link = algo.any(func a {
      a.agent_reasoning.contains(#text "experiment") or a.agent_reasoning.contains(#text "Experiment")
    });
    if (algo.size() > 0 and not has_link) {
      seed += 1;
      results.add(make_insight(seed, user_principal, org_id, #credential_gap,
        debug_show(algo.size()) # " algorithm/ML activities with no linked experiment records. Evidence gap for IRC \u00a741.",
        algo.map<ActivityTypes.RDActivity, Text>(func a { a.id }),
        ["Create Experiment records documenting hypothesis, method, results.", "Link experiments to activities.", "Document failures — they still qualify under IRC \u00a741."],
        0.8, now, debug_show(win_start), debug_show(win_end)));
    };

    results.toArray()
  };
};

