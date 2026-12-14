(function attachBorrowbomSupabase(global) {
  "use strict";

  var CDN_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
  var adapter = {
    state: "disabled",
    client: null,
    error: null,
    async initialize(config) {
      if (!config || !isUsableConfig(config)) return this;
      try {
        var supabaseModule = await loadSupabaseModule();
        this.client = supabaseModule.createClient(config.url, config.anonKey);
        this.state = "ready";
        return this;
      } catch (error) {
        this.state = "fallback";
        this.error = error instanceof Error ? error.message : "Supabase 로드 실패";
        return this;
      }
    },
    isReady() {
      return this.state === "ready" && Boolean(this.client);
    },
    async signUpStudent(profile, password) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.auth.signUp({
        email: String(profile.email || "").trim().toLowerCase(),
        password,
        options: {
          data: { full_name: String(profile.name || "").trim(), student_number: String(profile.studentNumber || "").trim().toUpperCase() },
          emailRedirectTo: window.location.origin + window.location.pathname
        }
      });
    },
    async resendStudentConfirmation(email) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.auth.resend({
        type: "signup",
        email: String(email || "").trim().toLowerCase(),
        options: { emailRedirectTo: window.location.origin + window.location.pathname }
      });
    },
    async requestStudentPasswordReset(email) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.auth.resetPasswordForEmail(String(email || "").trim().toLowerCase(), {
        redirectTo: window.location.origin + window.location.pathname
      });
    },
    async signInStudentByNumber(studentNumber, password) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      const result = await this.client.functions.invoke("student-login-by-number", {
        body: { studentNumber: String(studentNumber || "").trim().toUpperCase(), password }
      });
      if (result.error || !result.data?.access_token || !result.data?.refresh_token) {
        return { data: null, error: result.error || new Error(result.data?.error || "학번 또는 비밀번호를 확인해주세요.") };
      }
      const sessionResult = await this.client.auth.setSession({ access_token: result.data.access_token, refresh_token: result.data.refresh_token });
      if (sessionResult.error) return sessionResult;
      return { ...sessionResult, data: { ...sessionResult.data, profile: result.data.profile } };
    },
    async listEquipment() {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      var result = await this.client.from("equipment").select("id,equipment_type,spec,model_name,asset_no,status,storage_location,components,description,image_url,damage_history,status_reason,archived_at,disposed_at,created_at,updated_at").order("asset_no");
      return result;
    },
    async listRentalAvailability(fromDate) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.rpc("list_public_rental_availability", { p_from_date: fromDate });
    },
    async listEquipmentWishes() {
      if (!this.isReady()) return { data: null, error: "연결을 준비하고 있습니다." };
      return this.client.from("equipment_wishes").select("id,equipment_name,category,created_at").order("created_at", { ascending: false }).limit(100);
    },
    async createEquipmentWish(payload) {
      if (!this.isReady()) return { data: null, error: "연결을 준비하고 있습니다." };
      return this.client.from("equipment_wishes").insert({ equipment_name: payload.equipmentName, category: payload.category, reason: payload.reason, reference_url: payload.referenceUrl || null });
    },
    async listEquipmentReviews(assetNo) {
      if (!this.isReady()) return { data: null, error: "연결을 준비하고 있습니다." };
      return this.client.from("equipment_reviews").select("id,asset_no,rating,reviewer_alias,review_text,sample_url,created_at").eq("asset_no", assetNo).order("created_at", { ascending: false }).limit(50);
    },
    async createEquipmentReview(payload) {
      if (!this.isReady()) return { data: null, error: "연결을 준비하고 있습니다." };
      return this.client.from("equipment_reviews").insert({ asset_no: payload.assetNo, rating: payload.rating, reviewer_alias: payload.alias || "익명", review_text: payload.review, sample_url: payload.sampleUrl || null });
    },
    async createRentalRequest(payload) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      var startedAt = Date.now();
      var sessionResult = await rpcWithTimeout(this.client.auth.getSession(), 2500);
      var userId = sessionResult && sessionResult.data && sessionResult.data.session ? sessionResult.data.session.user.id : null;
      console.info("[rental-submit] session-ready", { elapsedMs: Date.now() - startedAt });
      var requestId = payload.requestId || (global.crypto && typeof global.crypto.randomUUID === "function" ? global.crypto.randomUUID() : createFallbackUuid());
      var requestStartedAt = Date.now();
      if (payload.requestType === "반납" && payload.sourceRequestId) {
        var returnResult = await rpcWithTimeout(this.client.rpc("create_rental_return_request", {
          p_request_id: requestId,
          p_source_request_id: payload.sourceRequestId,
          p_requester_id: userId,
          p_requester_name: payload.requesterName,
          p_requester_email: payload.requesterEmail,
          p_requester_phone: payload.requesterPhone,
          p_student_number: payload.studentNumber,
          p_purpose: payload.purpose,
          p_start_date: payload.startDate,
          p_end_date: payload.endDate,
          p_items: payload.items.map(function (item) { return { equipmentId: item.equipmentId, assetNo: item.assetNo, name: item.name }; })
        }), 8000);
        console.info("[rental-submit] return-rpc-finished", { elapsedMs: Date.now() - requestStartedAt, ok: !returnResult.error });
        return returnResult.error ? { data: null, error: returnResult.error } : { data: { id: requestId }, error: null };
      }
      var requestResult = await rpcWithTimeout(this.client.rpc("create_rental_request", {
        p_request_id: requestId,
        p_requester_id: userId,
        p_requester_name: payload.requesterName,
        p_requester_email: payload.requesterEmail,
        p_requester_phone: payload.requesterPhone,
        p_student_number: payload.studentNumber,
        p_purpose: payload.purpose,
        p_start_date: payload.startDate,
        p_end_date: payload.endDate,
        p_request_type: payload.requestType || "대여",
        p_return_components_confirmed: Boolean(payload.returnComponentsConfirmed),
        p_items: payload.items.map(function (item) {
          return { equipmentId: item.equipmentId, assetNo: item.assetNo, name: item.name };
        })
      }), 8000);
      console.info("[rental-submit] rental-rpc-finished", { elapsedMs: Date.now() - requestStartedAt, ok: !requestResult.error, code: requestResult.error && requestResult.error.code });
      if (requestResult.error) {
        // The connection can time out after Postgres has committed. Recheck by
        // this attempt's stable UUID before showing a failure or allowing retry.
        var retryableAmbiguous = requestResult.error.code === "TIMEOUT" || requestResult.error.code === "23P01" || requestResult.error.code === "23505";
        if (retryableAmbiguous) {
          var existing = await this.listStudentRentalRequests({ name: payload.requesterName, email: payload.requesterEmail, studentNumber: payload.studentNumber }, [requestId]);
          if (!existing.error && Array.isArray(existing.data) && existing.data.some(function (row) { return String(row.id) === String(requestId); })) {
            return { data: { id: requestId }, error: null };
          }
        }
        return { data: null, error: requestResult.error };
      }
      return { data: { id: requestId }, error: null };
    },
    async listMyRentalRequests() {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.from("rental_requests").select("id,source_request_id,requester_name,requester_email,requester_phone,student_number,request_type,return_components_confirmed,purpose,start_date,end_date,status,note,created_at,rental_request_items(request_id,equipment_id,asset_no_snapshot,equipment_name_snapshot,checked_out_at,checked_out_by,return_requested_at,returned_at,returned_by,processing_note)").order("created_at", { ascending: false });
    },
    async listStudentRentalRequests(profile, requestIds) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      const sessionResult = await rpcWithTimeout(this.client.auth.getSession(), 5000);
      const userId = sessionResult?.data?.session?.user?.id;
      if (sessionResult?.error || !userId) return { data: [], error: sessionResult?.error || null };
      return rpcWithTimeout(this.client.from("rental_requests")
        .select("id,source_request_id,request_type,purpose,start_date,end_date,status,note,created_at,rental_request_items(request_id,equipment_id,asset_no_snapshot,equipment_name_snapshot,checked_out_at,checked_out_by,return_requested_at,returned_at,returned_by,processing_note)")
        .eq("requester_id", userId)
        .eq("request_type", "대여")
        .order("created_at", { ascending: false })
        .limit(200), 8000);
    },
    async updateRentalRequestStatus(requestId, status) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.from("rental_requests").update({ status: status }).eq("id", requestId).select("id,status").single();
    },
    async setRentalReturnHold(returnRequestId, equipmentId, note) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.rpc("admin_set_rental_return_hold", {
        p_return_request_id: returnRequestId,
        p_equipment_id: equipmentId,
        p_note: note || ""
      });
    },
    async cancelStudentRentalRequest(requestId, profile) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.rpc("cancel_student_rental_request", {
        p_request_id: requestId,
        p_requester_name: profile.name,
        p_requester_email: profile.email,
        p_student_number: profile.studentNumber
      });
    },
    async reviewRentalRequest(requestId, approve, note) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.rpc("admin_review_rental_request", { p_request_id: requestId, p_approve: Boolean(approve), p_note: note || null });
    },
    async checkoutRentalItems(requestId, equipmentIds) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.rpc("admin_checkout_rental_items", { p_request_id: requestId, p_equipment_ids: equipmentIds });
    },
    async completeRentalItemReturns(requestId, equipmentIds) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.rpc("admin_complete_rental_item_returns", { p_request_id: requestId, p_equipment_ids: equipmentIds });
    },
    async updateEquipmentStatus(equipmentId, status, reason) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      var payload = { status: status, status_reason: reason || "" };
      payload.archived_at = status === "보관" ? new Date().toISOString() : null;
      payload.disposed_at = status === "폐기" ? new Date().toISOString() : null;
      return this.client.from("equipment").update(payload).eq("id", equipmentId).select("id,status,status_reason,archived_at,disposed_at").single();
    },
    async updateEquipmentDetails(equipmentId, fields) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.from("equipment").update({ model_name: fields.modelName, spec: fields.spec, description: fields.description, components: fields.components, image_url: fields.imageUrl, damage_history: fields.damageHistory, status_reason: fields.statusReason || "" }).eq("id", equipmentId).select("id,model_name,spec,description,components,image_url,damage_history,status_reason").single();
    },
    async createEquipment(payload) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.from("equipment").insert({ equipment_type: payload.category, model_name: payload.modelName, spec: payload.spec, asset_no: payload.assetNo, status: payload.status || "대출 가능", storage_location: payload.location, components: payload.components || [], description: payload.description || "", image_url: payload.imageUrl || null }).select("id,equipment_type,model_name,spec,asset_no,status,storage_location,components,description,image_url,damage_history,status_reason,archived_at,disposed_at").single();
    },
    async createAdminActivity(payload) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      var sessionResult = await this.client.auth.getSession();
      var user = sessionResult && sessionResult.data && sessionResult.data.session ? sessionResult.data.session.user : null;
      if (!user || !user.app_metadata || user.app_metadata.role !== "admin") return { data: null, error: new Error("관리자 Auth 역할이 확인되지 않았습니다.") };
      return this.client.from("admin_activity_log").insert({ actor_email: user.email || payload.actorEmail, action: payload.action, subject: payload.subject, reason: payload.reason || "", equipment_id: payload.equipmentId || null, request_id: payload.requestId || null });
    },
    async listAdminActivity() {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      var sessionResult = await this.client.auth.getSession();
      var user = sessionResult && sessionResult.data && sessionResult.data.session ? sessionResult.data.session.user : null;
      if (!user || !user.app_metadata || user.app_metadata.role !== "admin") return { data: null, error: new Error("관리자 Auth 역할이 확인되지 않았습니다.") };
      return this.client.from("admin_activity_log").select("id,actor_email,action,subject,reason,equipment_id,request_id,created_at").order("created_at", { ascending: false }).limit(500);
    }
  };

  async function rpcWithTimeout(query, timeoutMs) {
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timeoutId;
    var request = controller && query && typeof query.abortSignal === "function" ? query.abortSignal(controller.signal) : query;
    var timeout = new Promise(function (_, reject) {
      timeoutId = global.setTimeout(function () {
        if (controller) controller.abort();
        var error = new Error("Supabase request timed out");
        error.code = "TIMEOUT";
        reject(error);
      }, timeoutMs);
    });
    try {
      return await Promise.race([request, timeout]);
    } catch (error) {
      return { data: null, error: error };
    } finally {
      global.clearTimeout(timeoutId);
    }
  }

  function isUsableConfig(config) {
    return typeof config.url === "string" && config.url.startsWith("https://") && !config.url.includes("YOUR_PROJECT_REF") && typeof config.anonKey === "string" && config.anonKey.length > 20 && !config.anonKey.includes("YOUR_");
  }

  function loadSupabaseModule() {
    if (global.supabase && typeof global.supabase.createClient === "function") return Promise.resolve(global.supabase);
    return import(CDN_URL).then(function (module) {
      return module && typeof module.createClient === "function" ? module : Promise.reject(new Error("Supabase CDN 모듈을 찾을 수 없음"));
    });
  }

  function createFallbackUuid() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (char) {
      var random = Math.random() * 16 | 0;
      var value = char === "x" ? random : random & 3 | 8;
      return value.toString(16);
    });
  }

  global.BorrowbomSupabase = adapter;
})(window);
