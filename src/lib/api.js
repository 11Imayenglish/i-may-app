import { supabase } from "./supabase";

/* ------------------------------------------------------------------ */
/*  Auth                                                                */
/* ------------------------------------------------------------------ */
// "consent" is stored with the account as proof that the terms were accepted (RGPD accountability).
export async function signUp({ name, email, password, consent = {} }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name, ...consent } },
  });
  if (error) throw error;
  return data;
}

export async function signIn({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function requestPasswordReset(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin,
  });
  if (error) throw error;
}

export async function updatePassword(newPassword) {
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw error;
}

export async function fetchMyProfile() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  if (error) throw error;
  return data;
}

/* ------------------------------------------------------------------ */
/*  Student accounts (admin side)                                       */
/* ------------------------------------------------------------------ */
function rowToProfile(r) {
  return {
    id: r.id,
    name: r.name,
    email: r.email,
    status: r.status,
    isAdmin: r.is_admin,
    createdAt: r.created_at,
    plan: r.plan,
    planStartDate: r.plan_start_date,
    level: r.level || "",
    avatarUrl: r.avatar_url || "",
  };
}

export async function fetchAllProfiles() {
  const { data, error } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(rowToProfile);
}

// Private teacher notes about a student (city, job, goal, comments…). Only
// admins can read or write them: the table has no policy for students.
function rowToStudentNote(r) {
  return {
    city: r.city || "",
    occupation: r.occupation || "",
    age: r.age ?? "",
    maritalStatus: r.marital_status || "",
    hasChildren: r.has_children || "",
    childrenDetail: r.children_detail || "",
    goal: r.goal || "",
    comments: r.comments || "",
    rank: r.rank || "",
    destination: r.destination || "",
    // True when the military columns exist in the database (SQL already run).
    hasMilitaryColumns: "rank" in r,
    updatedAt: r.updated_at || null,
  };
}

export async function fetchStudentNote(userId) {
  const { data, error } = await supabase.from("student_notes").select("*").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return data ? rowToStudentNote(data) : null;
}

export async function saveStudentNote(userId, n) {
  const row = {
    user_id: userId,
    city: n.city.trim(),
    occupation: n.occupation.trim(),
    age: n.age === "" || n.age == null ? null : Number(n.age),
    marital_status: n.maritalStatus,
    has_children: n.hasChildren,
    children_detail: n.childrenDetail.trim(),
    goal: n.goal.trim(),
    comments: n.comments,
    updated_at: new Date().toISOString(),
  };
  // Rank and destination are only sent when the columns exist or something is typed,
  // so saving keeps working before that SQL has been run.
  if (n.hasMilitaryColumns || (n.rank || "").trim() || (n.destination || "").trim()) {
    row.rank = (n.rank || "").trim();
    row.destination = (n.destination || "").trim();
  }
  const { data, error } = await supabase.from("student_notes").upsert(row, { onConflict: "user_id" }).select().single();
  if (error) throw error;
  return rowToStudentNote(data);
}

// Student profile photo: shrunk to a small square so it loads fast, stored under
// avatars/<user id>/ in the public "media" bucket (students may only write there).
function squareAvatarBlob(file, size = 256) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      canvas.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("No se pudo preparar la imagen."))), "image/jpeg", 0.85);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("No se pudo leer la imagen."));
    };
    img.src = url;
  });
}

export async function uploadAvatar(file, userId) {
  const blob = await squareAvatarBlob(file);
  const path = `avatars/${userId}/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage.from("media").upload(path, blob, { contentType: "image/jpeg", cacheControl: "3600", upsert: false });
  if (error) throw error;
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}

export async function setMyAvatar(userId, url, previousUrl = "") {
  const { error } = await supabase.from("profiles").update({ avatar_url: url }).eq("id", userId);
  if (error) throw error;
  // Best effort: remove the old picture so the bucket doesn't fill up.
  const marker = "/media/";
  if (previousUrl && previousUrl.includes(marker)) {
    await supabase.storage.from("media").remove([previousUrl.split(marker)[1]]).catch(() => {});
  }
}

export async function updateProfileStatus(id, status) {
  const { error } = await supabase.from("profiles").update({ status }).eq("id", id);
  if (error) throw error;
}

export async function updateProfilePlan(id, plan, planStartDate) {
  const { error } = await supabase.from("profiles").update({ plan, plan_start_date: planStartDate || null }).eq("id", id);
  if (error) throw error;
}

export async function updateProfileLevel(id, level) {
  const { error } = await supabase.from("profiles").update({ level: level || null }).eq("id", id);
  if (error) throw error;
}

// Revokes the student's access to the app. It does not delete the underlying
// Supabase Auth account — that requires the service_role key, which must never
// ship to the browser. Remove the auth user from the Supabase dashboard if needed.
// Full erasure (RGPD): the profile photo and then the login account itself; the
// profile, results, notes and activity are removed with it by the database.
// Everything written in the database, for the admin to keep a copy on their own computer.
// Uploaded files (audios, documents, images) and passwords are not part of it.
const BACKUP_TABLES = {
  profiles: "id",
  exercises: "id",
  materials: "id",
  articles: "id",
  reviews: "id",
  site_config: "id",
  submissions: "id",
  activity: "item_id",
  student_notes: "user_id",
};

export async function exportBackup() {
  const tables = {};
  for (const [table, key] of Object.entries(BACKUP_TABLES)) {
    const rows = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await supabase.from(table).select("*").order(key).range(from, from + 999);
      if (error) throw new Error(`${table}: ${error.message}`);
      rows.push(...data);
      if (data.length < 1000) break;
    }
    tables[table] = rows;
  }
  return { createdAt: new Date().toISOString(), tables };
}

export async function deleteProfile(id) {
  const { data: files } = await supabase.storage.from("media").list(`avatars/${id}`);
  if (files?.length) {
    const { error: fileError } = await supabase.storage.from("media").remove(files.map((f) => `avatars/${id}/${f.name}`));
    if (fileError) throw fileError;
  }
  const { error } = await supabase.rpc("delete_student", { p_user: id });
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Exercises                                                           */
/* ------------------------------------------------------------------ */
function rowToExercise(r) {
  return {
    id: r.id,
    type: r.type,
    track: r.track,
    title: r.title,
    level: r.level,
    dateAdded: r.date_added,
    instructions: r.instructions || "",
    passage: r.passage || "",
    minWords: r.min_words,
    questions: r.questions || [],
    sortOrder: r.sort_order,
    audioUrl: r.audio_url || "",
    theoryFileUrl: r.theory_file_url || "",
    theoryFileName: r.theory_file_name || "",
    part: r.part || "",
    durationMinutes: r.duration_minutes || null,
    icon: r.icon || "",
  };
}

// Columns added later are only sent when used, so publishing keeps working
// even before the matching migration has been run.
function optionalExerciseColumns(ex) {
  const cols = {};
  if (ex.part) {
    cols.part = ex.part;
    cols.duration_minutes = ex.durationMinutes ? Number(ex.durationMinutes) : null;
  }
  // The icon column is only sent when there is an icon to set or one to clear.
  if (ex.icon || ex.hadIcon) cols.icon = ex.icon || "";
  return cols;
}

export async function fetchExercises() {
  const { data, error } = await supabase.from("exercises").select("*").order("sort_order", { ascending: true });
  if (error) throw error;
  return (data || []).map(rowToExercise);
}

// What visitors (and students who are not approved yet) can see: titles, levels,
// parts… but never the questions, texts, audio or files. The database function
// only returns those safe columns, so the content itself stays locked by RLS.
export async function fetchExerciseCatalog() {
  const { data, error } = await supabase.rpc("exercise_catalog");
  if (error) return [];
  return (data || [])
    .map((r) => ({
      ...rowToExercise({ ...r, questions: [] }),
      questionCount: r.question_count || 0,
      locked: true,
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function insertExercise(ex) {
  const { data: minRow } = await supabase
    .from("exercises")
    .select("sort_order")
    .order("sort_order", { ascending: true })
    .limit(1)
    .maybeSingle();
  const sortOrder = (minRow?.sort_order ?? 0) - 1000;
  const row = {
    type: ex.type,
    track: ex.track,
    title: ex.title,
    level: ex.level,
    instructions: ex.instructions,
    passage: ex.passage,
    min_words: ex.minWords,
    questions: ex.questions,
    sort_order: sortOrder,
    audio_url: ex.audioUrl || "",
    theory_file_url: ex.theoryFileUrl || "",
    theory_file_name: ex.theoryFileName || "",
    ...optionalExerciseColumns(ex),
  };
  const { data, error } = await supabase.from("exercises").insert(row).select().single();
  if (error) throw error;
  return rowToExercise(data);
}

export async function updateExercise(id, ex) {
  const row = {
    type: ex.type,
    track: ex.track,
    title: ex.title,
    level: ex.level,
    instructions: ex.instructions,
    passage: ex.passage,
    min_words: ex.minWords,
    questions: ex.questions,
    audio_url: ex.audioUrl || "",
    theory_file_url: ex.theoryFileUrl || "",
    theory_file_name: ex.theoryFileName || "",
    ...optionalExerciseColumns(ex),
  };
  const { data, error } = await supabase.from("exercises").update(row).eq("id", id).select().single();
  if (error) throw error;
  return rowToExercise(data);
}

export async function deleteExercise(id) {
  const { error } = await supabase.from("exercises").delete().eq("id", id);
  if (error) throw error;
}

export async function swapExerciseOrder(a, b) {
  const [{ error: e1 }, { error: e2 }] = await Promise.all([
    supabase.from("exercises").update({ sort_order: b.sortOrder }).eq("id", a.id),
    supabase.from("exercises").update({ sort_order: a.sortOrder }).eq("id", b.id),
  ]);
  if (e1) throw e1;
  if (e2) throw e2;
}

/* ------------------------------------------------------------------ */
/*  Articles                                                            */
/* ------------------------------------------------------------------ */
function rowToArticle(r) {
  return {
    id: r.id,
    track: r.track,
    title: r.title,
    coverImageUrl: r.cover_image_url || "",
    excerpt: r.excerpt || "",
    body: r.body || "",
    dateAdded: r.date_added,
    icon: r.icon || "",
    coverPosition: r.cover_position || "center",
    coverHeight: r.cover_height || null,
  };
}

export async function fetchArticles() {
  const { data, error } = await supabase.from("articles").select("*").order("date_added", { ascending: false });
  if (error) throw error;
  return (data || []).map(rowToArticle);
}

export async function fetchArticleCatalog() {
  const { data, error } = await supabase.rpc("article_catalog");
  // Before the catalog function exists, articles are still readable directly.
  if (error) return fetchArticles().catch(() => []);
  return (data || []).map((r) => ({ ...rowToArticle({ ...r, body: "" }), locked: true }));
}

export async function insertArticle(a) {
  const row = {
    track: a.track,
    title: a.title,
    cover_image_url: a.coverImageUrl,
    excerpt: a.excerpt,
    body: a.body,
    icon: a.icon || "",
    cover_position: a.coverPosition || "center",
    cover_height: a.coverHeight || null,
  };
  const { data, error } = await supabase.from("articles").insert(row).select().single();
  if (error) throw error;
  return rowToArticle(data);
}

export async function updateArticle(id, a) {
  const row = {
    track: a.track,
    title: a.title,
    cover_image_url: a.coverImageUrl,
    excerpt: a.excerpt,
    body: a.body,
    icon: a.icon || "",
    cover_position: a.coverPosition || "center",
    cover_height: a.coverHeight || null,
  };
  const { data, error } = await supabase.from("articles").update(row).eq("id", id).select().single();
  if (error) throw error;
  return rowToArticle(data);
}

export async function deleteArticle(id) {
  const { error } = await supabase.from("articles").delete().eq("id", id);
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Reviews (testimonials)                                              */
/* ------------------------------------------------------------------ */
function rowToReview(r) {
  return { id: r.id, authorName: r.author_name, rating: r.rating, body: r.body, dateAdded: r.date_added, featured: r.featured || false };
}

export async function fetchReviews() {
  const { data, error } = await supabase.from("reviews").select("*").order("date_added", { ascending: false });
  if (error) throw error;
  return (data || []).map(rowToReview);
}

export async function insertReview(rev) {
  const row = { author_name: rev.authorName, rating: rev.rating, body: rev.body, featured: rev.featured || false };
  const { data, error } = await supabase.from("reviews").insert(row).select().single();
  if (error) throw error;
  return rowToReview(data);
}

export async function updateReviewFeatured(id, featured) {
  const { error } = await supabase.from("reviews").update({ featured }).eq("id", id);
  if (error) throw error;
}

export async function deleteReview(id) {
  const { error } = await supabase.from("reviews").delete().eq("id", id);
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Materials                                                           */
/* ------------------------------------------------------------------ */
function rowToMaterial(r) {
  return {
    id: r.id,
    track: r.track,
    category: r.category,
    kind: r.kind,
    title: r.title,
    body: r.body || "",
    fileUrl: r.file_url || "",
    fileName: r.file_name || "",
    dateAdded: r.date_added,
    level: r.level || "",
    icon: r.icon || "",
  };
}

export async function fetchMaterials() {
  const { data, error } = await supabase.from("materials").select("*").order("date_added", { ascending: false });
  if (error) throw error;
  return (data || []).map(rowToMaterial);
}

export async function fetchMaterialCatalog() {
  const { data, error } = await supabase.rpc("material_catalog");
  if (error) return [];
  return (data || []).map((r) => ({ ...rowToMaterial({ ...r, body: "", file_url: "", file_name: "" }), locked: true }));
}

export async function insertMaterial(m) {
  const row = {
    track: m.track,
    category: m.category,
    kind: m.kind,
    title: m.title,
    body: m.body,
    file_url: m.fileUrl,
    file_name: m.fileName,
    level: m.level || null,
    ...(m.icon || m.hadIcon ? { icon: m.icon || "" } : {}),
  };
  const { data, error } = await supabase.from("materials").insert(row).select().single();
  if (error) throw error;
  return rowToMaterial(data);
}

export async function updateMaterial(id, m) {
  const row = {
    track: m.track,
    category: m.category,
    kind: m.kind,
    title: m.title,
    body: m.body,
    file_url: m.fileUrl,
    file_name: m.fileName,
    level: m.level || null,
    ...(m.icon || m.hadIcon ? { icon: m.icon || "" } : {}),
  };
  const { data, error } = await supabase.from("materials").update(row).eq("id", id).select().single();
  if (error) throw error;
  return rowToMaterial(data);
}

export async function deleteMaterial(id) {
  const { error } = await supabase.from("materials").delete().eq("id", id);
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Submissions                                                         */
/* ------------------------------------------------------------------ */
function rowToSubmission(r) {
  return {
    id: r.id,
    userId: r.user_id,
    userName: r.profiles?.name || "",
    userEmail: r.profiles?.email || "",
    exerciseId: r.exercise_id,
    exerciseTitle: r.exercises?.title || "",
    exerciseType: r.exercises?.type || "",
    track: r.exercises?.track || "",
    level: r.exercises?.level || "",
    score: r.score,
    total: r.total,
    completedAt: r.completed_at,
  };
}

export async function fetchSubmissions() {
  const { data, error } = await supabase
    .from("submissions")
    .select("*, profiles(name, email), exercises(title, type, track, level)")
    .order("completed_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(rowToSubmission);
}

// What each student has downloaded or marked as completed (theory, documents,
// writings). Only a record for the teacher: nothing disappears for the student.
export async function fetchActivity(userId) {
  const { data, error } = await supabase.from("activity").select("*").eq("user_id", userId).order("last_at", { ascending: false });
  if (error) throw error;
  return (data || []).map((r) => ({ itemType: r.item_type, itemId: r.item_id, action: r.action, times: r.times, lastAt: r.last_at }));
}

export async function logActivity(itemType, itemId, action) {
  const { error } = await supabase.rpc("log_activity", { p_type: itemType, p_item: itemId, p_action: action });
  if (error) throw error;
}

export async function upsertSubmission({ userId, exerciseId, score, total }) {
  const { error } = await supabase.from("submissions").upsert(
    { user_id: userId, exercise_id: exerciseId, score, total, completed_at: new Date().toISOString() },
    { onConflict: "user_id,exercise_id" }
  );
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Writing drafts                                                      */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/*  Image uploads (logo, banners — stored in the public "media" bucket) */
/* ------------------------------------------------------------------ */
// Picture used as an answer option: shrunk so it loads fast, kept in proportion.
export async function uploadOptionImage(file, folder = "options", maxSide = 900) {
  const blob = await new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("No se pudo preparar la imagen."))), "image/jpeg", 0.88);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("No se pudo leer la imagen."));
    };
    img.src = url;
  });
  const path = `${folder}/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage.from("media").upload(path, blob, { contentType: "image/jpeg", cacheControl: "3600", upsert: false });
  if (error) throw error;
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}

export async function uploadFile(file, folder = "uploads") {
  const ext = file.name.split(".").pop();
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from("media").getPublicUrl(path);
  return data.publicUrl;
}

/* ------------------------------------------------------------------ */
/*  Site config (colors, fonts, copy, layout — singleton row)           */
/* ------------------------------------------------------------------ */
export async function fetchSiteConfig() {
  const { data, error } = await supabase.from("site_config").select("data, custom_logo").eq("id", 1).single();
  if (error) throw error;
  return { config: data?.data || {}, customLogo: data?.custom_logo || null };
}

export async function saveSiteConfig(configData) {
  const { error } = await supabase.from("site_config").update({ data: configData }).eq("id", 1);
  if (error) throw error;
}

export async function saveCustomLogo(value) {
  const { error } = await supabase.from("site_config").update({ custom_logo: value }).eq("id", 1);
  if (error) throw error;
}

export async function clearCustomLogo() {
  const { error } = await supabase.from("site_config").update({ custom_logo: null }).eq("id", 1);
  if (error) throw error;
}

/* ------------------------------------------------------------------ */
/*  Per-browser preferences (not shared, no need for a backend)         */
/* ------------------------------------------------------------------ */
export function getPreferredTrack() {
  try {
    return localStorage.getItem("imay:preferredTrack");
  } catch {
    return null;
  }
}

export function setPreferredTrack(value) {
  try {
    localStorage.setItem("imay:preferredTrack", value);
  } catch {
    /* localStorage may be unavailable (private browsing) — fine to skip */
  }
}
