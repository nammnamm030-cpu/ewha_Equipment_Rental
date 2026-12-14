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
      var sessionResult = await this.client.auth.getSession();
      var userId = sessionResult && sessionResult.data && sessionResult.data.session ? sessionResult.data.session.user.id : null;
      var requestId = global.crypto && typeof global.crypto.randomUUID === "function" ? global.crypto.randomUUID() : createFallbackUuid();
      if (payload.requestType === "반납" && payload.sourceRequestId) {
        var returnResult = await this.client.rpc("create_rental_return_request", {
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
        });
        return returnResult.error ? { data: null, error: returnResult.error } : { data: { id: requestId }, error: null };
      }
      var requestResult = await this.client.rpc("create_rental_request", {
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
      });
      if (requestResult.error) return { data: null, error: requestResult.error };
      return { data: { id: requestId }, error: null };
    },
    async listMyRentalRequests() {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.from("rental_requests").select("id,source_request_id,requester_name,requester_email,requester_phone,student_number,request_type,return_components_confirmed,purpose,start_date,end_date,status,note,created_at,rental_request_items(request_id,equipment_id,asset_no_snapshot,equipment_name_snapshot,checked_out_at,checked_out_by,return_requested_at,returned_at,returned_by,processing_note)").order("created_at", { ascending: false });
    },
    async listStudentRentalRequests(profile) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      var query = this.client.from("rental_requests").select("id,requester_name,requester_email,requester_phone,student_number,request_type,return_components_confirmed,purpose,start_date,end_date,status,note,created_at,rental_request_items(request_id,equipment_id,asset_no_snapshot,equipment_name_snapshot,checked_out_at,checked_out_by,return_requested_at,returned_at,returned_by,processing_note)").eq("request_type", "대여").eq("requester_name", String(profile.name || "").trim()).eq("requester_email", String(profile.email || "").trim().toLowerCase()).eq("student_number", String(profile.studentNumber || "").trim().toUpperCase());
      return query.order("created_at", { ascending: false });
    },
    async updateRentalRequestStatus(requestId, status) {
      if (!this.isReady()) return { data: null, error: this.error || "Supabase 설정 없음" };
      return this.client.from("rental_requests").update({ status: status }).eq("id", requestId).select("id,status").single();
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
