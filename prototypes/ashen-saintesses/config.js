// PROTOTYPE - NOT FOR PRODUCTION
// Question: 영혼 3개를 바꿔 입으며 보스 규칙을 풀어 겨우 이기는 한 판이, 죽고 나서 편성을 바꿔 다시 도전하고 싶을 만큼 재미있는가?
// Date: 2026-12-08
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- 성녀 (player) ----
  player_hp: { value: 64, min: 20, max: 150, step: 1 },          // max HP at run start
  ap_per_turn: { value: 3, min: 1, max: 6, step: 1 },             // action points each turn
  hand_size: { value: 5, min: 3, max: 8, step: 1 },               // cards drawn each turn
  possess_cost: { value: 1, min: 0, max: 3, step: 1 },            // AP to put on (or swap) a soul
  possess_per_turn: { value: 1, min: 1, max: 3, step: 1 },        // soul swaps allowed per turn
  soul_slots: { value: 3, min: 1, max: 3, step: 1 },              // souls taken into a run

  // ---- 영혼 (souls) ----
  marta_line: { value: 0.25, min: 0.05, max: 0.5, step: 0.01 },   // execute line, share of enemy max HP
  marta_line_boss: { value: 0.15, min: 0.05, max: 0.5, step: 0.01 }, // execute line on the boss
  marta_bonus: { value: 0.5, min: 0, max: 2, step: 0.05 },        // extra attack damage below the line
  noose_line_up: { value: 0.1, min: 0, max: 0.3, step: 0.01 },    // 올가미 raises the line this fight
  bar_store: { value: 1.0, min: 0, max: 2, step: 0.05 },          // share of HP damage taken stored as grudge
  noel_eat_str: { value: 1, min: 0, max: 3, step: 1 },            // strength per eaten card at turn end
  or_block: { value: 6, min: 0, max: 20, step: 1 },               // block when a thread cancels

  // ---- 적 (enemies), HP and blows ----
  corpse_hp: { value: 34, min: 10, max: 120, step: 1 },
  corpse_hit: { value: 8, min: 1, max: 30, step: 1 },
  apprentice_hp: { value: 40, min: 10, max: 120, step: 1 },
  apprentice_bell: { value: 3, min: 1, max: 10, step: 1 },        // damage per card you played this turn
  apprentice_hit: { value: 7, min: 1, max: 30, step: 1 },
  floor_hp_up: { value: 0.18, min: 0, max: 1, step: 0.02 },       // extra enemy HP per map row
  elite_hp: { value: 78, min: 20, max: 200, step: 1 },
  elite_hit: { value: 11, min: 1, max: 40, step: 1 },
  elite_bell_limit: { value: 7, min: 3, max: 12, step: 1 },       // cards over two turns that ring the death toll
  boss_hp: { value: 120, min: 40, max: 400, step: 5 },
  boss_judgement: { value: 13, min: 1, max: 50, step: 1 },        // his blow when the mirror holds nothing
  boss_armor: { value: 0.5, min: 0, max: 0.9, step: 0.05 },       // share of damage he ignores unless groggy
  boss_groggy_max: { value: 6, min: 2, max: 20, step: 1 },        // groggy gauge to stagger him
  boss_shard: { value: 3, min: 0, max: 10, step: 1 },             // phase 2: extra damage per mirrored hit
  boss_bar_reflect: { value: 0.3, min: 0, max: 1, step: 0.05 },   // wearing 바르: share of your damage thrown back

  // ---- 카드 수치 (card numbers; costs live with the card) ----
  c_slash_dmg: { value: 6, min: 1, max: 30, step: 1 },
  c_guard_block: { value: 5, min: 1, max: 30, step: 1 },
  c_bloodprayer_dmg: { value: 9, min: 1, max: 30, step: 1 },
  c_bloodprayer_hp: { value: 3, min: 0, max: 15, step: 1 },
  c_smite_dmg: { value: 14, min: 1, max: 40, step: 1 },
  c_stigma_block: { value: 9, min: 1, max: 30, step: 1 },
  c_stigma_hp: { value: 2, min: 0, max: 15, step: 1 },
  c_martyr_str: { value: 2, min: 1, max: 6, step: 1 },
  c_martyr_hp: { value: 4, min: 0, max: 15, step: 1 },
  c_scythe_dmg: { value: 4, min: 1, max: 20, step: 1 },
  c_meditate_draw: { value: 2, min: 1, max: 5, step: 1 },
  c_lonely_dmg: { value: 7, min: 1, max: 30, step: 1 },
  c_lonely_first: { value: 20, min: 1, max: 50, step: 1 },        // when it is the turn's first card
  c_veil_block: { value: 14, min: 1, max: 40, step: 1 },
  c_pact_hp: { value: 6, min: 0, max: 20, step: 1 },
  c_pact_ap: { value: 2, min: 1, max: 4, step: 1 },
  c_verdict_dmg: { value: 5, min: 1, max: 30, step: 1 },
  c_execute_miss: { value: 5, min: 0, max: 30, step: 1 },         // 처형 above the line
  c_noose_dmg: { value: 5, min: 1, max: 30, step: 1 },
  c_tick_block: { value: 3, min: 0, max: 20, step: 1 },
  c_twinblade_dmg: { value: 3, min: 1, max: 20, step: 1 },
  c_invshield_block: { value: 8, min: 1, max: 30, step: 1 },
  c_hymn_dmg: { value: 4, min: 1, max: 30, step: 1 },
  c_hymn_per_str: { value: 2, min: 1, max: 5, step: 1 },
  c_cut_dmg: { value: 6, min: 1, max: 30, step: 1 },
  c_cut_soften: { value: 4, min: 0, max: 15, step: 1 },          // each enemy blow this turn
  c_devour_str: { value: 1, min: 0, max: 4, step: 1 },

  // ---- 런과 영혼 강림 (run, ash, summon) ----
  ash_fight: { value: 6, min: 0, max: 50, step: 1 },
  ash_elite: { value: 16, min: 0, max: 100, step: 1 },
  ash_boss: { value: 60, min: 0, max: 200, step: 1 },
  summon_cost: { value: 30, min: 5, max: 200, step: 5 },
  pickup_rate: { value: 0.5, min: 0, max: 1, step: 0.05 },        // this week's pickup soul's share of a summon
  rest_heal: { value: 0.3, min: 0, max: 1, step: 0.05 },          // share of max HP healed at a rest
  enemy_step: { value: 0.45, min: 0.1, max: 1.5, step: 0.05 },    // seconds between enemy blows on screen
};
