import type { FC, FormEvent } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Cloud,
  CloudOff,
  Copy,
  GraduationCap,
  Link2,
  LogOut,
  Mail,
  Pencil,
  RefreshCw,
  ShieldCheck,
  Unlink,
  Users,
  X,
} from 'lucide-react';
import {
  fetchCloudProfile,
  fetchLinkedStudents,
  fetchLinkedTeachers,
  linkTeacherByCode,
  mergeUserProgress,
  normalizeTeacherCode,
  pullCloudProgress,
  pushCloudProgress,
  sendMagicLink,
  signOutCloud,
  toggleTeacherRole,
  unlinkTeacher,
  updateDisplayName,
  verifyEmailOtp,
  type CloudErrorCode,
  type CloudProfile,
  type CloudSyncStatus,
  type LinkedStudentSummary,
  type LinkedTeacher,
} from '../services/cloudSync';
import {
  getSupabaseClient,
  isCloudSyncConfigured,
} from '../services/supabaseClient';
import type { Lang, UserProgress, UserSettings } from '../types/game';
import { TeacherDashboardModal } from './TeacherDashboardModal';
import '../styles/cloudSync.css';

export interface AccountSyncPanelProps {
  lang: Lang;
  progress: UserProgress;
  settings: UserSettings;
  onMergeCloudProgress: (merged: UserProgress) => void;
  onOpenTeacherDashboard?: (
    students: LinkedStudentSummary[],
    teacherCode: string
  ) => void;
  /** When true, App owns background session sync & debounced pushes so Notebook unmounts never drop progress or trigger duplicate requests. */
  externalSyncManaged?: boolean;
  externalSyncStatus?: CloudSyncStatus;
  externalSyncError?: string | null;
  onRequestManualSync?: () => Promise<void>;
}

interface ActiveCloudUser {
  id: string;
  email: string;
}

const SYNC_DEBOUNCE_MS = 1800;

const COPY = {
  title: {
    en: 'Account & cloud sync',
    es: 'Cuenta y sincronización',
  },
  localBadge: {
    en: 'Local mode',
    es: 'Modo local',
  },
  standbyMessage: {
    en: 'Your progress is saved on this device. Cloud sync and teacher tracking are ready to go — just connect your Supabase project.',
    es: 'Tu progreso se guarda en este dispositivo. La sincronización en la nube y el seguimiento docente ya están preparados — solo falta conectar tu proyecto de Supabase.',
  },
  standbyDetailsSummary: {
    en: 'How to enable cloud sync (3 steps)',
    es: 'Cómo activar la sincronización (3 pasos)',
  },
  standbyStep1: {
    en: 'Create a free Supabase project and run the SQL schema in docs/SUPABASE_AUTH_TEACHER_PLAN.md.',
    es: 'Crea un proyecto gratuito en Supabase y ejecuta el SQL de docs/SUPABASE_AUTH_TEACHER_PLAN.md.',
  },
  standbyStep2: {
    en: 'Enable Email sign-in (Magic Link / OTP code) and add your site URL under Auth → Redirect URLs.',
    es: 'Activa el inicio de sesión por correo (enlace de acceso / código OTP) y agrega la URL del sitio en Redirect URLs.',
  },
  standbyStep3: {
    en: 'Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in GitHub Actions Variables and redeploy.',
    es: 'Agrega VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en Variables de GitHub Actions y vuelve a desplegar.',
  },
  signedOutBadge: {
    en: 'Not signed in',
    es: 'Sin sesión',
  },
  signedOutDesc: {
    en: 'Sign in without a password to sync your progress across devices or share it with your teacher.',
    es: 'Inicia sesión sin contraseña para sincronizar tu progreso entre dispositivos o compartirlo con tu profe.',
  },
  emailLabel: {
    en: 'Email address',
    es: 'Correo electrónico',
  },
  emailPlaceholder: {
    en: 'you@email.com',
    es: 'tu@correo.com',
  },
  sendLinkBtn: {
    en: 'Send login link',
    es: 'Enviar enlace de acceso',
  },
  sendingBtn: {
    en: 'Sending…',
    es: 'Enviando…',
  },
  linkSentNotice: {
    en: 'We sent a login link to',
    es: 'Enviamos un enlace de acceso a',
  },
  otpHint: {
    en: 'Open it from your email or enter the 6-digit code below:',
    es: 'Ábrelo desde tu correo o ingresa aquí el código de 6 dígitos:',
  },
  otpPlaceholder: {
    en: '6-digit code',
    es: 'Código de 6 dígitos',
  },
  verifyOtpBtn: {
    en: 'Verify code',
    es: 'Verificar código',
  },
  verifyingBtn: {
    en: 'Verifying…',
    es: 'Verificando…',
  },
  resendBtn: {
    en: 'Resend link',
    es: 'Reenviar enlace',
  },
  changeEmailBtn: {
    en: 'Use another email',
    es: 'Cambiar correo',
  },
  statusSyncing: {
    en: 'Syncing…',
    es: 'Sincronizando…',
  },
  statusSynced: {
    en: 'Synced',
    es: 'Sincronizado',
  },
  statusError: {
    en: 'Sync error',
    es: 'Error de sincronización',
  },
  syncNowBtn: {
    en: 'Sync now',
    es: 'Sincronizar',
  },
  signOutBtn: {
    en: 'Sign out',
    es: 'Cerrar sesión',
  },
  editNameLabel: {
    en: 'Edit display name',
    es: 'Editar nombre',
  },
  namePlaceholder: {
    en: 'Your name',
    es: 'Tu nombre',
  },
  saveBtn: {
    en: 'Save',
    es: 'Guardar',
  },
  cancelBtn: {
    en: 'Cancel',
    es: 'Cancelar',
  },
  assignTeacherTitle: {
    en: 'Assign teacher',
    es: 'Asignar profe',
  },
  assignTeacherDesc: {
    en: 'Enter your teacher invite code to share read-only study progress.',
    es: 'Ingresa el código de tu profe para compartir tu progreso en modo solo lectura.',
  },
  teacherCodePlaceholder: {
    en: 'MTT-482K',
    es: 'MTT-482K',
  },
  linkBtn: {
    en: 'Link',
    es: 'Vincular',
  },
  linkingBtn: {
    en: 'Linking…',
    es: 'Vinculando…',
  },
  sharedWithPrefix: {
    en: 'Shared with:',
    es: 'Compartido con:',
  },
  readOnlyParen: {
    en: '(read-only)',
    es: '(solo lectura)',
  },
  unlinkBtn: {
    en: 'Unlink',
    es: 'Desvincular',
  },
  teacherModeTitle: {
    en: 'Teacher Mode (Sensei)',
    es: 'Modo Docente (Sensei)',
  },
  teacherModeDesc: {
    en: 'Generate a shareable code to follow your linked students’ progress.',
    es: 'Genera un código para ver el avance de tus alumnos vinculados.',
  },
  yourTeacherCode: {
    en: 'Your invite code',
    es: 'Tu código de docente',
  },
  copyCodeBtn: {
    en: 'Copy code',
    es: 'Copiar código',
  },
  copiedBtn: {
    en: 'Copied',
    es: 'Copiado',
  },
  viewStudentsBtn: {
    en: 'View my students',
    es: 'Ver mis alumnos',
  },
  loadingSession: {
    en: 'Checking session…',
    es: 'Verificando sesión…',
  },
  defaultLearnerName: {
    en: 'Learner',
    es: 'Estudiante',
  },
  errInvalidEmail: {
    en: 'Please enter a valid email address.',
    es: 'Ingresa un correo electrónico válido.',
  },
  errInvalidOtp: {
    en: 'Enter the 6-digit code from your email.',
    es: 'Ingresa el código de 6 dígitos que llegó a tu correo.',
  },
  errCodeNotFound: {
    en: 'No teacher was found with that code. Double-check it and try again.',
    es: 'No encontramos ningún docente con ese código. Revísalo e intenta de nuevo.',
  },
  errSelfLink: {
    en: 'You cannot assign yourself as your own teacher.',
    es: 'No puedes asignarte como tu propio docente.',
  },
  errInvalidCode: {
    en: 'Enter a valid code like MTT-482K.',
    es: 'Ingresa un código válido, por ejemplo MTT-482K.',
  },
  errGeneric: {
    en: 'Something went wrong. Please try again.',
    es: 'Ocurrió un problema. Intenta de nuevo.',
  },
  linkedSuccessPrefix: {
    en: 'Progress shared with',
    es: 'Progreso compartido con',
  },
} as const;

function localizeError(
  lang: Lang,
  errorCode?: CloudErrorCode,
  fallback?: string
): string {
  if (errorCode === 'not_found') return COPY.errCodeNotFound[lang];
  if (errorCode === 'self_link') return COPY.errSelfLink[lang];
  if (errorCode === 'invalid_input') return COPY.errInvalidCode[lang];
  return fallback || COPY.errGeneric[lang];
}

function deriveFallbackName(email: string, lang: Lang): string {
  const localPart = email.split('@')[0]?.trim();
  return localPart || COPY.defaultLearnerName[lang];
}

export const AccountSyncPanel: FC<AccountSyncPanelProps> = ({
  lang,
  progress,
  settings,
  onMergeCloudProgress,
  onOpenTeacherDashboard,
  externalSyncManaged = false,
  externalSyncStatus,
  externalSyncError = null,
  onRequestManualSync,
}) => {
  const [authLoading, setAuthLoading] = useState(
    () => isCloudSyncConfigured && getSupabaseClient() !== null
  );
  const [user, setUser] = useState<ActiveCloudUser | null>(null);
  const [profile, setProfile] = useState<CloudProfile | null>(null);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>(
    isCloudSyncConfigured ? 'signed-out' : 'offline'
  );
  const [syncError, setSyncError] = useState<string | null>(null);

  // Auth form state
  const [emailInput, setEmailInput] = useState('');
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Inline display name editing
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState('');
  const [savingName, setSavingName] = useState(false);

  // Teacher link state (student side)
  const [linkedTeachers, setLinkedTeachers] = useState<LinkedTeacher[]>([]);
  const [teacherCodeInput, setTeacherCodeInput] = useState('');
  const [linkingTeacher, setLinkingTeacher] = useState(false);
  const [unlinkingId, setUnlinkingId] = useState<string | null>(null);
  const [teacherLinkFeedback, setTeacherLinkFeedback] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  // Teacher mode & dashboard state (sensei side)
  const [togglingTeacher, setTogglingTeacher] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [students, setStudents] = useState<LinkedStudentSummary[]>([]);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [studentsError, setStudentsError] = useState<string | null>(null);

  // Refs to avoid stale closures and prevent echo-sync loops after cloud merge
  const progressRef = useRef(progress);
  const settingsRef = useRef(settings);
  const onMergeRef = useRef(onMergeCloudProgress);
  const initialSyncStartedUserRef = useRef<string | null>(null);
  const initialSyncedUserRef = useRef<string | null>(null);
  const hydratedProfileUserRef = useRef<string | null>(null);
  const lastPushedSigRef = useRef<string>('');
  const langRef = useRef(lang);

  useEffect(() => {
    progressRef.current = progress;
    settingsRef.current = settings;
    onMergeRef.current = onMergeCloudProgress;
    langRef.current = lang;
  }, [lang, onMergeCloudProgress, progress, settings]);

  const computeSyncSignature = useCallback(
    (p: UserProgress, s: UserSettings) =>
      JSON.stringify({ p, currentChapter: s.currentChapter, s }),
    []
  );

  const hydrateProfileOnly = useCallback(async (activeUser: ActiveCloudUser) => {
    const [profileRes, teachersRes] = await Promise.all([
      fetchCloudProfile(activeUser.id),
      fetchLinkedTeachers(activeUser.id),
    ]);

    if (profileRes.ok) {
      setProfile(
        profileRes.data ?? {
          id: activeUser.id,
          displayName: deriveFallbackName(activeUser.email, langRef.current),
          role: 'student',
          teacherCode: null,
          updatedAt: new Date().toISOString(),
        }
      );
    }

    if (teachersRes.ok) {
      setLinkedTeachers(teachersRes.data);
    }
  }, []);

  const hydrateAndSyncUser = useCallback(
    async (activeUser: ActiveCloudUser) => {
      setSyncStatus('syncing');
      setSyncError(null);

      const [profileRes, teachersRes, pullRes] = await Promise.all([
        fetchCloudProfile(activeUser.id),
        fetchLinkedTeachers(activeUser.id),
        pullCloudProgress(activeUser.id),
      ]);

      if (profileRes.ok) {
        setProfile(
          profileRes.data ?? {
            id: activeUser.id,
            displayName: deriveFallbackName(activeUser.email, langRef.current),
            role: 'student',
            teacherCode: null,
            updatedAt: new Date().toISOString(),
          }
        );
      }

      if (teachersRes.ok) {
        setLinkedTeachers(teachersRes.data);
      }

      if (!pullRes.ok) {
        setSyncStatus('error');
        setSyncError(pullRes.error);
        initialSyncedUserRef.current = activeUser.id;
        return;
      }

      const localProgress = progressRef.current;
      const localSettings = settingsRef.current;

      const finalProgress = pullRes.data
        ? mergeUserProgress(localProgress, pullRes.data.progress)
        : localProgress;

      lastPushedSigRef.current = computeSyncSignature(
        finalProgress,
        localSettings
      );

      if (pullRes.data) {
        onMergeRef.current(finalProgress);
      }

      const pushRes = await pushCloudProgress(
        activeUser.id,
        finalProgress,
        localSettings
      );
      initialSyncedUserRef.current = activeUser.id;

      if (pushRes.ok) {
        setSyncStatus('synced');
      } else {
        setSyncStatus('error');
        setSyncError(pushRes.error);
      }
    },
    [computeSyncSignature]
  );

  // Subscribe to Supabase auth session only when configured
  useEffect(() => {
    if (!isCloudSyncConfigured) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    let cancelled = false;

    const applySessionUser = (
      sessionUser: { id: string; email?: string | null } | null
    ) => {
      if (cancelled) return;
      if (!sessionUser) {
        setUser(null);
        setProfile(null);
        setLinkedTeachers([]);
        setStudents([]);
        setDashboardOpen(false);
        setSyncStatus('signed-out');
        setSyncError(null);
        initialSyncStartedUserRef.current = null;
        initialSyncedUserRef.current = null;
        hydratedProfileUserRef.current = null;
        lastPushedSigRef.current = '';
        return;
      }

      const nextUser: ActiveCloudUser = {
        id: sessionUser.id,
        email: sessionUser.email ?? '',
      };
      setUser(nextUser);
      setSentEmail(null);
      setOtpInput('');
      setAuthError(null);

      if (externalSyncManaged) {
        if (hydratedProfileUserRef.current !== nextUser.id) {
          hydratedProfileUserRef.current = nextUser.id;
          void hydrateProfileOnly(nextUser);
        }
      } else if (initialSyncStartedUserRef.current !== nextUser.id) {
        initialSyncStartedUserRef.current = nextUser.id;
        void hydrateAndSyncUser(nextUser);
      }
    };

    void supabase.auth
      .getSession()
      .then(({ data }) => {
        applySessionUser(data.session?.user ?? null);
      })
      .finally(() => {
        if (!cancelled) {
          setAuthLoading(false);
        }
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      applySessionUser(session?.user ?? null);
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [externalSyncManaged, hydrateAndSyncUser, hydrateProfileOnly]);

  // Debounced automatic push whenever progress or settings change while signed in (standalone mode only)
  useEffect(() => {
    if (externalSyncManaged || !isCloudSyncConfigured || !user) return;
    if (initialSyncedUserRef.current !== user.id) return;

    const nextSig = computeSyncSignature(progress, settings);
    if (nextSig === lastPushedSigRef.current) return;

    const timerId = window.setTimeout(() => {
      setSyncStatus('syncing');
      setSyncError(null);
      void pushCloudProgress(user.id, progress, settings).then((res) => {
        if (res.ok) {
          lastPushedSigRef.current = nextSig;
          setSyncStatus('synced');
        } else {
          setSyncStatus('error');
          setSyncError(res.error);
        }
      });
    }, SYNC_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [computeSyncSignature, externalSyncManaged, progress, settings, user]);

  // Graceful zero-network standby card when Supabase env vars are not set
  if (!isCloudSyncConfigured) {
    return (
      <div className="cloud-sync-card is-standby">
        <div className="cs-standby-head">
          <div className="cs-title-group">
            <CloudOff size={17} className="cs-icon-muted" aria-hidden="true" />
            <h3 className="cs-title">{COPY.title[lang]}</h3>
          </div>
          <span className="cs-badge is-local">{COPY.localBadge[lang]}</span>
        </div>

        <p className="cs-standby-text">{COPY.standbyMessage[lang]}</p>

        <details className="cs-standby-details">
          <summary className="cs-standby-summary">
            {COPY.standbyDetailsSummary[lang]}
          </summary>
          <ol className="cs-standby-steps">
            <li>{COPY.standbyStep1[lang]}</li>
            <li>{COPY.standbyStep2[lang]}</li>
            <li>{COPY.standbyStep3[lang]}</li>
          </ol>
        </details>
      </div>
    );
  }

  const handleSendMagicLink = async (event: FormEvent) => {
    event.preventDefault();
    setAuthError(null);

    const targetEmail = (sentEmail ?? emailInput).trim().toLowerCase();
    if (!targetEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail)) {
      setAuthError(COPY.errInvalidEmail[lang]);
      return;
    }

    setAuthBusy(true);
    const res = await sendMagicLink(targetEmail);
    setAuthBusy(false);

    if (!res.ok) {
      setAuthError(
        res.errorCode === 'invalid_input'
          ? COPY.errInvalidEmail[lang]
          : res.error || COPY.errGeneric[lang]
      );
      return;
    }

    setEmailInput(targetEmail);
    setSentEmail(targetEmail);
  };

  const handleVerifyOtp = async (event: FormEvent) => {
    event.preventDefault();
    if (!sentEmail) return;
    setAuthError(null);

    const cleanCode = otpInput.replace(/[\s-]+/g, '').trim();
    if (!/^\d{6}$/.test(cleanCode)) {
      setAuthError(COPY.errInvalidOtp[lang]);
      return;
    }

    setAuthBusy(true);
    const res = await verifyEmailOtp(sentEmail, cleanCode);
    setAuthBusy(false);

    if (!res.ok) {
      setAuthError(
        res.errorCode === 'invalid_input'
          ? COPY.errInvalidOtp[lang]
          : res.error || COPY.errGeneric[lang]
      );
    }
  };

  const handleManualSync = async () => {
    if (!user) return;
    setSyncError(null);
    if (externalSyncManaged && onRequestManualSync) {
      await Promise.all([hydrateProfileOnly(user), onRequestManualSync()]);
      return;
    }
    await hydrateAndSyncUser(user);
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    await signOutCloud();
    setAuthBusy(false);
  };

  const handleStartEditName = () => {
    const current =
      profile?.displayName ||
      (user ? deriveFallbackName(user.email, lang) : '');
    setNameDraft(current);
    setEditingName(true);
  };

  const handleSaveName = async (event: FormEvent) => {
    event.preventDefault();
    if (!user) return;
    const clean = nameDraft.trim();
    if (!clean) return;

    setSavingName(true);
    const res = await updateDisplayName(user.id, clean);
    setSavingName(false);

    if (res.ok) {
      setProfile(res.data);
      setEditingName(false);
    } else {
      setSyncError(res.error);
    }
  };

  const handleLinkTeacher = async (event: FormEvent) => {
    event.preventDefault();
    if (!user) return;
    setTeacherLinkFeedback(null);

    const normalized = normalizeTeacherCode(teacherCodeInput);
    if (!normalized || normalized.length < 4) {
      setTeacherLinkFeedback({
        kind: 'error',
        text: COPY.errInvalidCode[lang],
      });
      return;
    }

    setLinkingTeacher(true);
    const res = await linkTeacherByCode(normalized);
    if (!res.ok) {
      setLinkingTeacher(false);
      setTeacherLinkFeedback({
        kind: 'error',
        text: localizeError(lang, res.errorCode, res.error),
      });
      return;
    }

    const teachersRes = await fetchLinkedTeachers(user.id);
    setLinkingTeacher(false);

    if (teachersRes.ok) {
      setLinkedTeachers(teachersRes.data);
    }
    setTeacherCodeInput('');
    setTeacherLinkFeedback({
      kind: 'success',
      text: `${COPY.linkedSuccessPrefix[lang]} ${res.data.teacherName}.`,
    });
  };

  const handleUnlinkTeacher = async (teacherId: string) => {
    if (!user) return;
    setTeacherLinkFeedback(null);
    setUnlinkingId(teacherId);
    const res = await unlinkTeacher(user.id, teacherId);
    setUnlinkingId(null);

    if (res.ok) {
      setLinkedTeachers((prev) =>
        prev.filter((item) => item.teacherId !== teacherId)
      );
    } else {
      setTeacherLinkFeedback({
        kind: 'error',
        text: res.error || COPY.errGeneric[lang],
      });
    }
  };

  const handleToggleTeacherMode = async () => {
    if (!user || togglingTeacher) return;
    const nextEnable = profile?.role !== 'teacher';

    setTogglingTeacher(true);
    const res = await toggleTeacherRole(user.id, nextEnable);
    setTogglingTeacher(false);

    if (res.ok) {
      setProfile(res.data);
    } else {
      setSyncError(res.error);
    }
  };

  const handleCopyTeacherCode = async () => {
    const code = profile?.teacherCode;
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  };

  const loadStudentsRoster = async (notifyParent: boolean) => {
    if (!user) return;
    setStudentsLoading(true);
    setStudentsError(null);

    const res = await fetchLinkedStudents(user.id);
    setStudentsLoading(false);

    if (res.ok) {
      setStudents(res.data);
      if (notifyParent && profile?.teacherCode) {
        onOpenTeacherDashboard?.(res.data, profile.teacherCode);
      }
    } else {
      setStudentsError(res.error || COPY.errGeneric[lang]);
    }
  };

  const handleOpenTeacherDashboard = () => {
    setDashboardOpen(true);
    void loadStudentsRoster(true);
  };

  const displayName =
    profile?.displayName ||
    (user ? deriveFallbackName(user.email, lang) : COPY.defaultLearnerName[lang]);
  const isTeacher = profile?.role === 'teacher';
  const effectiveSyncStatus =
    externalSyncManaged && externalSyncStatus ? externalSyncStatus : syncStatus;
  const effectiveSyncError =
    syncError ?? (externalSyncManaged ? externalSyncError : null);

  return (
    <div className="cloud-sync-card">
      {/* Header Row */}
      <div className="cs-header">
        <div className="cs-title-group">
          <Cloud size={18} className="cs-icon-accent" aria-hidden="true" />
          <h3 className="cs-title">{COPY.title[lang]}</h3>
        </div>

        {authLoading ? (
          <span className="cs-badge is-local">{COPY.loadingSession[lang]}</span>
        ) : !user ? (
          <span className="cs-badge is-local">{COPY.signedOutBadge[lang]}</span>
        ) : (
          <span
            className={`cs-badge ${
              effectiveSyncStatus === 'synced'
                ? 'is-synced'
                : effectiveSyncStatus === 'error'
                  ? 'is-error'
                  : 'is-syncing'
            }`}
            role="status"
          >
            {effectiveSyncStatus === 'syncing' && (
              <RefreshCw size={12} className="cs-spin" aria-hidden="true" />
            )}
            {effectiveSyncStatus === 'synced' && (
              <Check size={12} aria-hidden="true" />
            )}
            <span>
              {effectiveSyncStatus === 'synced'
                ? COPY.statusSynced[lang]
                : effectiveSyncStatus === 'error'
                  ? COPY.statusError[lang]
                  : COPY.statusSyncing[lang]}
            </span>
          </span>
        )}
      </div>

      {/* Signed-Out Flow */}
      {!authLoading && !user && (
        <div className="cs-auth-body">
          <p className="cs-desc">{COPY.signedOutDesc[lang]}</p>

          {!sentEmail ? (
            <form className="cs-inline-form" onSubmit={handleSendMagicLink}>
              <label className="cs-sr-only" htmlFor="cs-email-input">
                {COPY.emailLabel[lang]}
              </label>
              <input
                id="cs-email-input"
                type="email"
                inputMode="email"
                autoComplete="email"
                className="cs-input"
                placeholder={COPY.emailPlaceholder[lang]}
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                disabled={authBusy}
                required
              />
              <button
                type="submit"
                className="btn btn-primary btn-sm cs-submit-btn"
                disabled={authBusy || !emailInput.trim()}
              >
                <Mail size={14} aria-hidden="true" />
                <span>
                  {authBusy ? COPY.sendingBtn[lang] : COPY.sendLinkBtn[lang]}
                </span>
              </button>
            </form>
          ) : (
            <div className="cs-otp-panel">
              <div className="cs-alert is-info">
                <span>
                  {COPY.linkSentNotice[lang]} <strong>{sentEmail}</strong>.{' '}
                  {COPY.otpHint[lang]}
                </span>
              </div>

              <form className="cs-inline-form" onSubmit={handleVerifyOtp}>
                <label className="cs-sr-only" htmlFor="cs-otp-input">
                  {COPY.otpPlaceholder[lang]}
                </label>
                <input
                  id="cs-otp-input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={8}
                  className="cs-input cs-input-code"
                  placeholder={COPY.otpPlaceholder[lang]}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  disabled={authBusy}
                />
                <button
                  type="submit"
                  className="btn btn-primary btn-sm cs-submit-btn"
                  disabled={authBusy || otpInput.replace(/\D/g, '').length < 6}
                >
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>
                    {authBusy
                      ? COPY.verifyingBtn[lang]
                      : COPY.verifyOtpBtn[lang]}
                  </span>
                </button>
              </form>

              <div className="cs-otp-actions">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleSendMagicLink}
                  disabled={authBusy}
                >
                  {COPY.resendBtn[lang]}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setSentEmail(null);
                    setOtpInput('');
                    setAuthError(null);
                  }}
                  disabled={authBusy}
                >
                  {COPY.changeEmailBtn[lang]}
                </button>
              </div>
            </div>
          )}

          {authError && (
            <div className="cs-alert is-error" role="alert">
              <span>{authError}</span>
            </div>
          )}
        </div>
      )}

      {/* Signed-In Flow */}
      {!authLoading && user && (
        <div className="cs-signed-in-body">
          {/* Identity & Session Actions */}
          <div className="cs-account-row">
            <div className="cs-identity">
              {editingName ? (
                <form className="cs-name-edit-form" onSubmit={handleSaveName}>
                  <label className="cs-sr-only" htmlFor="cs-display-name-input">
                    {COPY.editNameLabel[lang]}
                  </label>
                  <input
                    id="cs-display-name-input"
                    type="text"
                    maxLength={60}
                    className="cs-input cs-input-compact"
                    placeholder={COPY.namePlaceholder[lang]}
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    disabled={savingName}
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="btn btn-primary btn-sm"
                    disabled={savingName || !nameDraft.trim()}
                    aria-label={COPY.saveBtn[lang]}
                  >
                    <Check size={14} aria-hidden="true" />
                    <span>{COPY.saveBtn[lang]}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setEditingName(false)}
                    disabled={savingName}
                    aria-label={COPY.cancelBtn[lang]}
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                </form>
              ) : (
                <div className="cs-name-row">
                  <span className="cs-display-name">{displayName}</span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm cs-edit-name-btn"
                    onClick={handleStartEditName}
                    aria-label={COPY.editNameLabel[lang]}
                    title={COPY.editNameLabel[lang]}
                  >
                    <Pencil size={13} aria-hidden="true" />
                  </button>
                </div>
              )}
              {user.email && <span className="cs-email-caption">{user.email}</span>}
            </div>

            <div className="cs-session-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleManualSync}
                disabled={effectiveSyncStatus === 'syncing'}
              >
                <RefreshCw
                  size={13}
                  className={
                    effectiveSyncStatus === 'syncing' ? 'cs-spin' : undefined
                  }
                  aria-hidden="true"
                />
                <span>{COPY.syncNowBtn[lang]}</span>
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={handleSignOut}
                disabled={authBusy}
              >
                <LogOut size={13} aria-hidden="true" />
                <span>{COPY.signOutBtn[lang]}</span>
              </button>
            </div>
          </div>

          {effectiveSyncError && (
            <div className="cs-alert is-error" role="alert">
              <span>{effectiveSyncError}</span>
            </div>
          )}

          {/* Assign Teacher (Student Side) */}
          <div className="cs-subsection">
            <div className="cs-subhead">
              <Link2 size={15} aria-hidden="true" />
              <h4 className="cs-subtitle">{COPY.assignTeacherTitle[lang]}</h4>
            </div>
            <p className="cs-subdesc">{COPY.assignTeacherDesc[lang]}</p>

            <form className="cs-inline-form" onSubmit={handleLinkTeacher}>
              <label className="cs-sr-only" htmlFor="cs-teacher-code-input">
                {COPY.assignTeacherTitle[lang]}
              </label>
              <input
                id="cs-teacher-code-input"
                type="text"
                maxLength={12}
                className="cs-input cs-input-code"
                placeholder={COPY.teacherCodePlaceholder[lang]}
                value={teacherCodeInput}
                onChange={(e) =>
                  setTeacherCodeInput(e.target.value.toUpperCase())
                }
                disabled={linkingTeacher}
              />
              <button
                type="submit"
                className="btn btn-secondary btn-sm cs-submit-btn"
                disabled={linkingTeacher || teacherCodeInput.trim().length < 4}
              >
                <Link2 size={14} aria-hidden="true" />
                <span>
                  {linkingTeacher ? COPY.linkingBtn[lang] : COPY.linkBtn[lang]}
                </span>
              </button>
            </form>

            {teacherLinkFeedback && (
              <div
                className={`cs-alert ${
                  teacherLinkFeedback.kind === 'error' ? 'is-error' : 'is-success'
                }`}
                role={teacherLinkFeedback.kind === 'error' ? 'alert' : 'status'}
              >
                <span>{teacherLinkFeedback.text}</span>
              </div>
            )}

            {linkedTeachers.length > 0 && (
              <ul className="cs-linked-list">
                {linkedTeachers.map((teacher) => (
                  <li key={teacher.linkId} className="cs-linked-item">
                    <span className="cs-linked-text">
                      <ShieldCheck size={14} aria-hidden="true" />
                      <span>
                        {COPY.sharedWithPrefix[lang]}{' '}
                        <strong>{teacher.displayName}</strong>{' '}
                        <span className="cs-muted-inline">
                          {COPY.readOnlyParen[lang]}
                        </span>
                      </span>
                    </span>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm cs-unlink-btn"
                      disabled={unlinkingId === teacher.teacherId}
                      onClick={() => handleUnlinkTeacher(teacher.teacherId)}
                    >
                      <Unlink size={13} aria-hidden="true" />
                      <span>{COPY.unlinkBtn[lang]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Teacher Mode (Sensei Side) */}
          <div className="cs-subsection">
            <div className="cs-teacher-toggle-row">
              <div className="cs-teacher-toggle-copy">
                <div className="cs-subhead">
                  <GraduationCap size={15} aria-hidden="true" />
                  <h4 className="cs-subtitle">{COPY.teacherModeTitle[lang]}</h4>
                </div>
                <p className="cs-subdesc">{COPY.teacherModeDesc[lang]}</p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isTeacher}
                aria-label={COPY.teacherModeTitle[lang]}
                className={`cs-switch${isTeacher ? ' is-on' : ''}`}
                disabled={togglingTeacher}
                onClick={handleToggleTeacherMode}
              >
                <span className="cs-switch-thumb" aria-hidden="true" />
              </button>
            </div>

            {isTeacher && (
              <div className="cs-teacher-panel">
                {profile?.teacherCode && (
                  <div className="cs-teacher-code-row">
                    <span className="cs-code-caption">
                      {COPY.yourTeacherCode[lang]}:
                    </span>
                    <div className="cs-code-actions">
                      <code className="cs-code-stamp">
                        {profile.teacherCode}
                      </code>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={handleCopyTeacherCode}
                      >
                        {copiedCode ? (
                          <>
                            <Check size={13} aria-hidden="true" />
                            <span>{COPY.copiedBtn[lang]}</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" />
                            <span>{COPY.copyCodeBtn[lang]}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  className="btn btn-primary btn-sm cs-roster-btn"
                  onClick={handleOpenTeacherDashboard}
                >
                  <Users size={14} aria-hidden="true" />
                  <span>{COPY.viewStudentsBtn[lang]}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Read-Only Sensei Roster Modal / Mobile Sheet */}
      {isTeacher && (
        <TeacherDashboardModal
          open={dashboardOpen}
          onOpenChange={setDashboardOpen}
          lang={lang}
          teacherCode={profile?.teacherCode ?? null}
          teacherName={displayName}
          students={students}
          loading={studentsLoading}
          error={studentsError}
          onRefresh={() => {
            void loadStudentsRoster(false);
          }}
        />
      )}
    </div>
  );
};
