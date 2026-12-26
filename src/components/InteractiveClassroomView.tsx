import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  MonitorUp,
  MonitorOff,
  PhoneOff,
  MessageSquare,
  Users,
  Hand,
  Smile,
  Copy,
  Check,
  UserPlus,
  Send,
  PenTool,
  Eraser,
  Trash2,
  X,
  ArrowLeft,
  ShieldCheck,
  Clock,
  Wifi,
  WifiOff,
  GraduationCap,
  BookOpen,
  Search,
  Sparkles,
  Power,
  AlertCircle,
} from 'lucide-react';
import {
  ClassroomSession,
  ClassroomParticipant,
  ClassroomChatMessage,
  WhiteboardStroke,
  ClassroomInvitedStudent,
} from '../types';
import {
  buildClassroomShareUrl,
  buildClassroomWsUrl,
  endClassroomSession,
  fetchClassroomById,
  inviteStudentsToClassroom,
  JUNIOR_SCHOOL_QUICK_ROSTER,
} from '../services/classroomService';
import { getRegisteredUsers } from '../services/authStorage';

interface InteractiveClassroomViewProps {
  roomId: string;
  defaultUser?: {
    id?: string;
    name?: string;
    role?: 'teacher' | 'student';
    gradeLevel?: string;
  };
  onExit: () => void;
  onRoomEnded?: () => void;
}

interface FloatingReaction {
  id: string;
  emoji: string;
  name: string;
  leftPercent: number;
}

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
};

const REACTION_EMOJIS = ['👍', '👏', '💡', '❤️', '✋', '🎉'];
const WHITEBOARD_COLORS = ['#F59E0B', '#38BDF8', '#10B981', '#F43F5E', '#FFFFFF', '#A78BFA'];

function getInitials(name: string): string {
  return (name || 'U')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

function formatDuration(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

const RemoteVideoTile: React.FC<{
  participant: ClassroomParticipant;
  stream?: MediaStream;
  isSpotlight?: boolean;
}> = ({ participant, stream, isSpotlight }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (stream) {
      el.srcObject = stream;
      el.play().catch(() => {
        // Autoplay might wait for user gesture in strict browsers
      });
    } else {
      el.srcObject = null;
    }
  }, [stream]);

  const hasLiveVideo = Boolean(stream && stream.getVideoTracks().some((t) => t.readyState === 'live' && t.enabled) && (participant.camOn || participant.screenSharing));

  return (
    <div
      className={`relative rounded-2xl overflow-hidden bg-[#0F2342] border transition-all ${
        participant.handRaised
          ? 'border-amber-400 ring-2 ring-amber-400/50'
          : participant.screenSharing
          ? 'border-cyan-400 ring-2 ring-cyan-400/40'
          : 'border-slate-700/70'
      } ${isSpotlight ? 'w-full h-full min-h-[280px]' : 'aspect-video min-h-[180px]'} flex items-center justify-center shadow-lg`}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className={`w-full h-full ${participant.screenSharing ? 'object-contain bg-slate-950' : 'object-cover'} ${
          hasLiveVideo ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
        }`}
      />

      {!hasLiveVideo && (
        <div className="flex flex-col items-center justify-center gap-2.5 p-4">
          <div
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-sora font-bold shadow-xl border-2 ${
              participant.role === 'teacher'
                ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 border-amber-200/70'
                : 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-blue-300/60'
            }`}
          >
            {getInitials(participant.name)}
          </div>
          <span className="text-xs text-slate-300 font-medium">
            {participant.camOn ? 'Connecting video...' : 'Camera off'}
          </span>
        </div>
      )}

      {/* Top badges */}
      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
            participant.role === 'teacher'
              ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
              : 'bg-blue-500/20 text-blue-100 border-blue-400/40'
          }`}
        >
          {participant.role === 'teacher' ? 'Host • Teacher' : participant.gradeLevel || 'Student'}
        </span>
        {participant.screenSharing && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/90 text-slate-950 flex items-center gap-1">
            <MonitorUp className="w-3 h-3" /> Presenting
          </span>
        )}
      </div>

      {participant.handRaised && (
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[11px] font-bold flex items-center gap-1 shadow-md animate-bounce">
          <Hand className="w-3.5 h-3.5" /> Hand raised
        </div>
      )}

      {/* Bottom identity bar */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
        <div className="px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-md border border-white/10 text-white text-xs font-semibold flex items-center gap-1.5 truncate">
          {participant.micOn ? (
            <Mic className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          ) : (
            <MicOff className="w-3.5 h-3.5 text-rose-400 shrink-0" />
          )}
          <span className="truncate">{participant.name}</span>
        </div>
      </div>
    </div>
  );
};

export const InteractiveClassroomView: React.FC<InteractiveClassroomViewProps> = ({
  roomId,
  defaultUser,
  onExit,
  onRoomEnded,
}) => {
  // Room loading & pre-join lobby state
  const [loadingRoom, setLoadingRoom] = useState(true);
  const [roomError, setRoomError] = useState<string | null>(null);
  const [classroom, setClassroom] = useState<ClassroomSession | null>(null);
  const [joined, setJoined] = useState(false);

  // Lobby profile choices
  const [displayName, setDisplayName] = useState<string>(defaultUser?.name || '');
  const [selectedRole, setSelectedRole] = useState<'teacher' | 'student'>(defaultUser?.role || 'student');
  const [gradeLevel, setGradeLevel] = useState<string>(defaultUser?.gradeLevel || 'JSS2');
  const [micOn, setMicOn] = useState<boolean>(true);
  const [camOn, setCamOn] = useState<boolean>(true);
  const [screenSharing, setScreenSharing] = useState<boolean>(false);
  const [handRaised, setHandRaised] = useState<boolean>(false);
  const [mediaNotice, setMediaNotice] = useState<string | null>(null);

  // Live room state
  const [wsStatus, setWsStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [selfPeerId, setSelfPeerId] = useState<string | null>(null);
  const [participants, setParticipants] = useState<ClassroomParticipant[]>([]);
  const [remoteStreams, setRemoteStreams] = useState<Record<string, MediaStream>>({});
  const [chatMessages, setChatMessages] = useState<ClassroomChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [unreadChatCount, setUnreadChatCount] = useState(0);
  const [whiteboardStrokes, setWhiteboardStrokes] = useState<WhiteboardStroke[]>([]);
  const [stageMode, setStageMode] = useState<'video' | 'whiteboard'>('video');
  const [drawerTab, setDrawerTab] = useState<'participants' | 'chat' | null>('participants');
  const [showReactionsMenu, setShowReactionsMenu] = useState(false);
  const [reactions, setReactions] = useState<FloatingReaction[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteSearch, setInviteSearch] = useState('');
  const [customInviteName, setCustomInviteName] = useState('');
  const [customInviteEmail, setCustomInviteEmail] = useState('');
  const [customInviteGrade, setCustomInviteGrade] = useState('JSS2');
  const [inviteBusy, setInviteBusy] = useState(false);
  const [inviteFeedback, setInviteFeedback] = useState<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [endedByHost, setEndedByHost] = useState(false);

  // Whiteboard drawing state
  const [brushColor, setBrushColor] = useState('#F59E0B');
  const [brushSize, setBrushSize] = useState(4);
  const [isEraser, setIsEraser] = useState(false);
  const isDrawingRef = useRef(false);
  const currentStrokeRef = useRef<{ id: string; points: { x: number; y: number }[] } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Media & networking refs
  const localVideoPreviewRef = useRef<HTMLVideoElement | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const pcsRef = useRef<Map<string, RTCPeerConnection>>(new Map());
  const selfPeerIdRef = useRef<string | null>(null);
  const reconnectTimerRef = useRef<number | null>(null);
  const intentionalCloseRef = useRef<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const drawerTabRef = useRef<'participants' | 'chat' | null>(drawerTab);

  useEffect(() => {
    drawerTabRef.current = drawerTab;
    if (drawerTab === 'chat') {
      setUnreadChatCount(0);
    }
  }, [drawerTab]);

  // Load classroom metadata on mount
  useEffect(() => {
    let active = true;
    setLoadingRoom(true);
    setRoomError(null);
    fetchClassroomById(roomId)
      .then((room) => {
        if (!active) return;
        if (!room) {
          setRoomError('This classroom link could not be found or has been removed.');
        } else {
          setClassroom(room);
          if (room.status === 'ended') {
            setEndedByHost(true);
          }
          if (!defaultUser?.name && defaultUser?.role === 'teacher') {
            setDisplayName(room.teacherName || 'Teacher');
          }
        }
      })
      .catch(() => {
        if (active) setRoomError('Unable to reach classroom server. Please check your connection.');
      })
      .finally(() => {
        if (active) setLoadingRoom(false);
      });
    return () => {
      active = false;
    };
  }, [roomId, defaultUser?.name, defaultUser?.role]);

  // Call duration timer while joined
  useEffect(() => {
    if (!joined || endedByHost) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [joined, endedByHost]);

  // Scroll chat to newest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, drawerTab]);

  const showNotice = useCallback((msg: string) => {
    setMediaNotice(msg);
    window.setTimeout(() => {
      setMediaNotice((curr) => (curr === msg ? null : curr));
    }, 3600);
  }, []);

  const attachLocalStreamToPreview = useCallback(() => {
    const el = localVideoPreviewRef.current;
    if (!el) return;
    const activeStream = screenStreamRef.current || localStreamRef.current;
    el.srcObject = activeStream || null;
    if (activeStream) {
      el.play().catch(() => {});
    }
  }, []);

  // Re-attach local preview whenever switching between lobby/live/video views
  useEffect(() => {
    attachLocalStreamToPreview();
  }, [joined, stageMode, camOn, screenSharing, attachLocalStreamToPreview]);

  // Acquire local mic/camera with graceful fallback for iframe/headless environments
  const ensureLocalMedia = useCallback(
    async (wantAudio: boolean, wantVideo: boolean) => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (wantAudio || wantVideo) {
          showNotice('Camera/mic unavailable in this browser view — joined with avatar, chat & whiteboard.');
        }
        return null;
      }
      if (!wantAudio && !wantVideo) return null;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: wantAudio ? { echoCancellation: true, noiseSuppression: true } : false,
          video: wantVideo ? { width: { ideal: 640 }, height: { ideal: 360 }, facingMode: 'user' } : false,
        });
        localStreamRef.current = stream;
        attachLocalStreamToPreview();
        return stream;
      } catch {
        try {
          if (wantAudio && wantVideo) {
            const audioOnly = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
            localStreamRef.current = audioOnly;
            setCamOn(false);
            showNotice('Camera permission unavailable — joined with microphone audio.');
            return audioOnly;
          }
        } catch {
          // Ignore secondary failure
        }
        setMicOn(false);
        setCamOn(false);
        showNotice('Camera/mic permission blocked — you can still speak in chat & use the whiteboard.');
        return null;
      }
    },
    [attachLocalStreamToPreview, showNotice]
  );

  // Stop all media tracks and WebRTC peers on exit
  const cleanupConnections = useCallback(() => {
    intentionalCloseRef.current = true;
    if (reconnectTimerRef.current) {
      window.clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
    }
    if (wsRef.current) {
      try {
        if (wsRef.current.readyState === WebSocket.OPEN) {
          wsRef.current.send(JSON.stringify({ type: 'leave_room' }));
        }
        wsRef.current.close();
      } catch {
        // Ignore close error
      }
      wsRef.current = null;
    }
    pcsRef.current.forEach((pc) => {
      try {
        pc.close();
      } catch {
        // Ignore
      }
    });
    pcsRef.current.clear();
    setRemoteStreams({});
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach((t) => t.stop());
      screenStreamRef.current = null;
    }
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupConnections();
    };
  }, [cleanupConnections]);

  const sendWs = useCallback((payload: Record<string, any>) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(payload));
    }
  }, []);

  const closePeerConnection = useCallback((peerId: string) => {
    const pc = pcsRef.current.get(peerId);
    if (pc) {
      try {
        pc.close();
      } catch {
        // Ignore
      }
      pcsRef.current.delete(peerId);
    }
    setRemoteStreams((prev) => {
      if (!prev[peerId]) return prev;
      const next = { ...prev };
      delete next[peerId];
      return next;
    });
  }, []);

  const createPeerConnection = useCallback(
    (targetPeerId: string) => {
      const existing = pcsRef.current.get(targetPeerId);
      if (existing) return existing;

      const pc = new RTCPeerConnection(RTC_CONFIG);
      pcsRef.current.set(targetPeerId, pc);

      // Add local audio & active video/screen track
      const camStream = localStreamRef.current;
      if (camStream) {
        camStream.getAudioTracks().forEach((track) => {
          pc.addTrack(track, camStream);
        });
      }
      const videoSource = screenStreamRef.current || camStream;
      const videoTrack = videoSource?.getVideoTracks()[0];
      if (videoTrack && videoSource) {
        pc.addTrack(videoTrack, videoSource);
      }

      pc.ontrack = (event) => {
        const remoteStream = event.streams[0] || new MediaStream([event.track]);
        setRemoteStreams((prev) => ({
          ...prev,
          [targetPeerId]: remoteStream,
        }));
      };

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          sendWs({
            type: 'webrtc_signal',
            targetPeerId,
            signal: { candidate: event.candidate },
          });
        }
      };

      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
          closePeerConnection(targetPeerId);
        }
      };

      return pc;
    },
    [closePeerConnection, sendWs]
  );

  const pushFloatingReaction = useCallback((emoji: string, name: string, id?: string) => {
    const reactId = id || `react-${Date.now()}-${Math.random()}`;
    const leftPercent = 18 + Math.floor(Math.random() * 64);
    setReactions((prev) => [...prev.slice(-8), { id: reactId, emoji, name, leftPercent }]);
    window.setTimeout(() => {
      setReactions((prev) => prev.filter((r) => r.id !== reactId));
    }, 3200);
  }, []);

  const connectRoomWebSocket = useCallback(
    (joinProfile: { id: string; name: string; role: 'teacher' | 'student'; gradeLevel: string; micOn: boolean; camOn: boolean }) => {
      if (wsRef.current) {
        try {
          wsRef.current.close();
        } catch {
          // Ignore
        }
      }
      setWsStatus('connecting');
      const ws = new WebSocket(buildClassroomWsUrl());
      wsRef.current = ws;

      ws.onopen = () => {
        setWsStatus('connected');
        ws.send(
          JSON.stringify({
            type: 'join_room',
            roomId,
            user: {
              id: joinProfile.id,
              name: joinProfile.name,
              role: joinProfile.role,
              gradeLevel: joinProfile.gradeLevel,
              micOn: joinProfile.micOn,
              camOn: joinProfile.camOn,
            },
          })
        );
      };

      ws.onmessage = async (event) => {
        let data: any;
        try {
          data = JSON.parse(event.data);
        } catch {
          return;
        }

        if (data.type === 'room:error') {
          setRoomError(data.error || 'Could not join classroom.');
          return;
        }

        if (data.type === 'room:state') {
          selfPeerIdRef.current = data.selfPeerId;
          setSelfPeerId(data.selfPeerId);
          if (data.classroom) setClassroom(data.classroom);
          const list: ClassroomParticipant[] = Array.isArray(data.participants) ? data.participants : [];
          setParticipants(list);
          if (Array.isArray(data.chatMessages)) setChatMessages(data.chatMessages);
          if (Array.isArray(data.whiteboardStrokes)) setWhiteboardStrokes(data.whiteboardStrokes);

          // Initiate WebRTC offers from the newly joined peer to existing peers
          for (const p of list) {
            if (p.peerId !== data.selfPeerId) {
              try {
                const pc = createPeerConnection(p.peerId);
                const offer = await pc.createOffer({ offerToReceiveAudio: true, offerToReceiveVideo: true });
                await pc.setLocalDescription(offer);
                ws.send(
                  JSON.stringify({
                    type: 'webrtc_signal',
                    targetPeerId: p.peerId,
                    signal: { sdp: pc.localDescription },
                  })
                );
              } catch {
                // Keep room active even if WebRTC offer fails
              }
            }
          }
          return;
        }

        if (data.type === 'participant:joined' && data.participant) {
          setParticipants((prev) => {
            const exists = prev.some((p) => p.peerId === data.participant.peerId);
            return exists
              ? prev.map((p) => (p.peerId === data.participant.peerId ? data.participant : p))
              : [...prev, data.participant];
          });
          showNotice(`${data.participant.name} joined the classroom.`);
          return;
        }

        if (data.type === 'participant:updated' && data.participant) {
          setParticipants((prev) =>
            prev.map((p) => (p.peerId === data.participant.peerId ? data.participant : p))
          );
          return;
        }

        if (data.type === 'participant:left' && data.peerId) {
          setParticipants((prev) => prev.filter((p) => p.peerId !== data.peerId));
          closePeerConnection(data.peerId);
          return;
        }

        if (data.type === 'webrtc:signal' && data.fromPeerId && data.signal) {
          const pc = createPeerConnection(data.fromPeerId);
          try {
            if (data.signal.sdp) {
              await pc.setRemoteDescription(new RTCSessionDescription(data.signal.sdp));
              if (data.signal.sdp.type === 'offer') {
                const answer = await pc.createAnswer();
                await pc.setLocalDescription(answer);
                ws.send(
                  JSON.stringify({
                    type: 'webrtc_signal',
                    targetPeerId: data.fromPeerId,
                    signal: { sdp: pc.localDescription },
                  })
                );
              }
            } else if (data.signal.candidate) {
              await pc.addIceCandidate(new RTCIceCandidate(data.signal.candidate));
            }
          } catch {
            // Gracefully ignore transient ICE/SDP mismatches
          }
          return;
        }

        if (data.type === 'chat:message' && data.message) {
          setChatMessages((prev) =>
            prev.some((m) => m.id === data.message.id) ? prev : [...prev, data.message]
          );
          if (drawerTabRef.current !== 'chat' && data.message.senderId !== joinProfile.id) {
            setUnreadChatCount((c) => c + 1);
          }
          return;
        }

        if (data.type === 'whiteboard:stroke' && data.stroke) {
          setWhiteboardStrokes((prev) =>
            prev.some((s) => s.id === data.stroke.id) ? prev : [...prev, data.stroke]
          );
          return;
        }

        if (data.type === 'whiteboard:clear') {
          setWhiteboardStrokes([]);
          return;
        }

        if (data.type === 'reaction' && data.emoji) {
          pushFloatingReaction(data.emoji, data.name || 'Participant', data.id);
          return;
        }

        if (data.type === 'classroom:invited' && data.classroom) {
          setClassroom(data.classroom);
          return;
        }

        if (data.type === 'classroom:ended') {
          setEndedByHost(true);
          if (data.classroom) setClassroom(data.classroom);
          showNotice('The host teacher has ended this live classroom session.');
        }
      };

      ws.onclose = () => {
        setWsStatus('disconnected');
        if (!intentionalCloseRef.current) {
          reconnectTimerRef.current = window.setTimeout(() => {
            connectRoomWebSocket(joinProfile);
          }, 3000);
        }
      };

      ws.onerror = () => {
        setWsStatus('disconnected');
      };
    },
    [closePeerConnection, createPeerConnection, pushFloatingReaction, roomId, showNotice]
  );

  // Join button handler
  const handleJoinClassroom = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanName = displayName.trim() || (selectedRole === 'teacher' ? classroom?.teacherName || 'Teacher' : 'Student');
    setDisplayName(cleanName);
    intentionalCloseRef.current = false;

    const stream = await ensureLocalMedia(micOn, camOn);
    const hasAudio = Boolean(stream?.getAudioTracks().some((t) => t.enabled));
    const hasVideo = Boolean(stream?.getVideoTracks().some((t) => t.enabled));

    setJoined(true);
    connectRoomWebSocket({
      id: defaultUser?.id || `usr-${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: cleanName,
      role: selectedRole,
      gradeLevel: gradeLevel || classroom?.gradeLevel || 'JSS2',
      micOn: stream ? hasAudio : false,
      camOn: stream ? hasVideo : false,
    });
  };

  // Toggle mic
  const handleToggleMic = async () => {
    const nextMic = !micOn;
    const stream = localStreamRef.current;
    if (stream && stream.getAudioTracks().length > 0) {
      stream.getAudioTracks().forEach((t) => {
        t.enabled = nextMic;
      });
      setMicOn(nextMic);
      sendWs({ type: 'media_state', micOn: nextMic, camOn, screenSharing });
      return;
    }
    if (nextMic) {
      const acquired = await ensureLocalMedia(true, false);
      if (acquired) {
        pcsRef.current.forEach((pc) => {
          acquired.getAudioTracks().forEach((track) => pc.addTrack(track, acquired));
        });
        setMicOn(true);
        sendWs({ type: 'media_state', micOn: true, camOn, screenSharing });
      }
    } else {
      setMicOn(false);
      sendWs({ type: 'media_state', micOn: false, camOn, screenSharing });
    }
  };

  // Toggle camera
  const handleToggleCam = async () => {
    const nextCam = !camOn;
    const stream = localStreamRef.current;
    if (stream && stream.getVideoTracks().length > 0) {
      stream.getVideoTracks().forEach((t) => {
        t.enabled = nextCam;
      });
      setCamOn(nextCam);
      sendWs({ type: 'media_state', micOn, camOn: nextCam, screenSharing });
      return;
    }
    if (nextCam) {
      const acquired = await ensureLocalMedia(false, true);
      if (acquired && acquired.getVideoTracks().length > 0) {
        const videoTrack = acquired.getVideoTracks()[0];
        pcsRef.current.forEach((pc) => {
          const sender = pc.getSenders().find((s) => s.track?.kind === 'video');
          if (sender) sender.replaceTrack(videoTrack).catch(() => {});
          else pc.addTrack(videoTrack, acquired);
        });
        setCamOn(true);
        sendWs({ type: 'media_state', micOn, camOn: true, screenSharing });
      }
    } else {
      setCamOn(false);
      sendWs({ type: 'media_state', micOn, camOn: false, screenSharing });
    }
  };

  // Toggle screen sharing
  const handleToggleScreenShare = async () => {
    if (screenSharing) {
      if (screenStreamRef.current) {
        screenStreamRef.current.getTracks().forEach((t) => t.stop());
        screenStreamRef.current = null;
      }
      const camTrack = localStreamRef.current?.getVideoTracks()[0] || null;
      pcsRef.current.forEach((pc) => {
        const sender = pc.getSenders().find((s) => s.track?.kind === 'video');
        if (sender && camTrack) sender.replaceTrack(camTrack).catch(() => {});
      });
      setScreenSharing(false);
      attachLocalStreamToPreview();
      sendWs({ type: 'media_state', micOn, camOn, screenSharing: false });
      return;
    }

    if (!navigator.mediaDevices?.getDisplayMedia) {
      showNotice('Screen sharing is not supported in this browser window.');
      return;
    }
    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      screenStreamRef.current = displayStream;
      const screenTrack = displayStream.getVideoTracks()[0];
      pcsRef.current.forEach((pc) => {
        const sender = pc.getSenders().find((s) => s.track?.kind === 'video');
        if (sender) sender.replaceTrack(screenTrack).catch(() => {});
        else pc.addTrack(screenTrack, displayStream);
      });
      screenTrack.onended = () => {
        screenStreamRef.current = null;
        setScreenSharing(false);
        const camTrack = localStreamRef.current?.getVideoTracks()[0] || null;
        pcsRef.current.forEach((pc) => {
          const sender = pc.getSenders().find((s) => s.track?.kind === 'video');
          if (sender && camTrack) sender.replaceTrack(camTrack).catch(() => {});
        });
        attachLocalStreamToPreview();
        sendWs({ type: 'media_state', micOn, camOn, screenSharing: false });
      };
      setScreenSharing(true);
      setStageMode('video');
      attachLocalStreamToPreview();
      sendWs({ type: 'media_state', micOn, camOn, screenSharing: true });
    } catch {
      showNotice('Screen sharing cancelled.');
    }
  };

  // Raise / lower hand
  const handleToggleHand = () => {
    const next = !handRaised;
    setHandRaised(next);
    sendWs({ type: 'hand_toggle', raised: next });
  };

  // Send reaction
  const handleSendReaction = (emoji: string) => {
    sendWs({ type: 'reaction', emoji });
    setShowReactionsMenu(false);
  };

  // Send chat message
  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    sendWs({
      type: 'chat_message',
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      text,
    });
    setChatInput('');
  };

  // Copy shareable link
  const handleCopyInviteLink = () => {
    if (!classroom) return;
    const url = buildClassroomShareUrl(classroom.sharePath);
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    showNotice('Invite link copied — paste it to share with your student.');
    window.setTimeout(() => setCopiedLink(false), 2500);
  };

  // End class (teacher host only)
  const handleEndClass = async () => {
    if (!classroom) return;
    await endClassroomSession(classroom.roomId);
    setEndedByHost(true);
    cleanupConnections();
    if (onRoomEnded) onRoomEnded();
  };

  // Leave class
  const handleLeaveClass = () => {
    cleanupConnections();
    onExit();
  };

  // Whiteboard rendering
  useEffect(() => {
    if (stageMode !== 'whiteboard') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Subtle dark chalkboard grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    for (const stroke of whiteboardStrokes) {
      if (!stroke.points || stroke.points.length < 2) continue;
      ctx.beginPath();
      ctx.strokeStyle = stroke.isEraser ? '#0B1D3A' : stroke.color;
      ctx.lineWidth = stroke.isEraser ? stroke.size * 3.2 : stroke.size;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.moveTo(stroke.points[0].x * canvas.width, stroke.points[0].y * canvas.height);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x * canvas.width, stroke.points[i].y * canvas.height);
      }
      ctx.stroke();
    }
  }, [stageMode, whiteboardStrokes]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
    };
  };

  const handleBoardPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(e);
    isDrawingRef.current = true;
    const strokeId = `str-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    currentStrokeRef.current = { id: strokeId, points: [pt] };
    setWhiteboardStrokes((prev) => [
      ...prev,
      {
        id: strokeId,
        color: brushColor,
        size: brushSize,
        isEraser,
        points: [pt],
        authorName: displayName || 'Participant',
      },
    ]);
  };

  const handleBoardPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;
    const pt = getCanvasPoint(e);
    const active = currentStrokeRef.current;
    active.points.push(pt);
    setWhiteboardStrokes((prev) =>
      prev.map((s) => (s.id === active.id ? { ...s, points: [...active.points] } : s))
    );
  };

  const handleBoardPointerUp = () => {
    if (!isDrawingRef.current || !currentStrokeRef.current) return;
    const active = currentStrokeRef.current;
    isDrawingRef.current = false;
    currentStrokeRef.current = null;
    if (active.points.length >= 2) {
      sendWs({
        type: 'whiteboard_stroke',
        stroke: {
          id: active.id,
          color: brushColor,
          size: brushSize,
          isEraser,
          points: active.points,
        },
      });
    }
  };

  const handleClearWhiteboard = () => {
    setWhiteboardStrokes([]);
    sendWs({ type: 'whiteboard_clear' });
  };

  // Invite-more directory (combine registered students + junior school roster)
  const inviteDirectory = useMemo(() => {
    const reg = getRegisteredUsers()
      .filter((u) => u.role === 'student')
      .map((s) => ({
        id: s.id,
        studentId: s.studentId,
        name: s.name,
        email: s.email,
        gradeLevel: s.gradeLevel || 'JSS2',
      }));
    const merged: ClassroomInvitedStudent[] = [...reg];
    for (const item of JUNIOR_SCHOOL_QUICK_ROSTER) {
      const exists = merged.some(
        (m) => m.email?.toLowerCase() === item.email?.toLowerCase() || m.name.toLowerCase() === item.name.toLowerCase()
      );
      if (!exists) merged.push(item);
    }
    const q = inviteSearch.trim().toLowerCase();
    if (!q) return merged;
    return merged.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.gradeLevel.toLowerCase().includes(q) ||
        (m.email || '').toLowerCase().includes(q)
    );
  }, [inviteSearch]);

  const handleInviteStudent = async (student: ClassroomInvitedStudent) => {
    if (!classroom) return;
    setInviteBusy(true);
    setInviteFeedback(null);
    try {
      const updated = await inviteStudentsToClassroom(classroom.roomId, [student]);
      setClassroom(updated);
      setInviteFeedback(`Invited ${student.name} (${student.gradeLevel}). Notification sent!`);
    } catch {
      setInviteFeedback('Could not send invite right now.');
    } finally {
      setInviteBusy(false);
    }
  };

  const handleInviteCustomStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInviteName.trim() || !classroom) return;
    await handleInviteStudent({
      id: `cust-${Date.now()}`,
      name: customInviteName.trim(),
      email: customInviteEmail.trim() || undefined,
      gradeLevel: customInviteGrade,
    });
    setCustomInviteName('');
    setCustomInviteEmail('');
  };

  const remoteParticipants = participants.filter((p) => p.peerId !== selfPeerId);
  const spotlightParticipant = remoteParticipants.find((p) => p.screenSharing) || null;
  const selfParticipant = participants.find((p) => p.peerId === selfPeerId) || {
    peerId: selfPeerId || 'self',
    userId: defaultUser?.id || 'self',
    name: displayName || 'You',
    role: selectedRole,
    gradeLevel,
    micOn,
    camOn,
    screenSharing,
    handRaised,
    joinedAt: new Date().toISOString(),
  };

  const hasLocalVideo = Boolean(
    (screenStreamRef.current && screenSharing) ||
      (localStreamRef.current?.getVideoTracks().some((t) => t.readyState === 'live' && t.enabled) && camOn)
  );

  // Loading state
  if (loadingRoom) {
    return (
      <div className="min-h-screen bg-[#071120] text-slate-100 flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 rounded-full border-2 border-amber-400 border-t-transparent animate-spin mx-auto" />
          <p className="text-sm font-sora font-semibold text-slate-200">Loading interactive classroom...</p>
          <p className="text-xs text-slate-400 font-mono">Room ID: {roomId}</p>
        </div>
      </div>
    );
  }

  // Error / not found state
  if (roomError || !classroom) {
    return (
      <div className="min-h-screen bg-[#071120] text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-[#0F2342] border border-slate-700 rounded-3xl p-8 text-center space-y-5 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7 text-rose-400" />
          </div>
          <div className="space-y-2">
            <h1 className="font-sora font-bold text-xl text-white">Classroom Unavailable</h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              {roomError || 'This shared classroom link does not exist or has expired.'}
            </p>
          </div>
          <button
            onClick={onExit}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-sora font-bold text-xs transition cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Return to iLearnit-365
          </button>
        </div>
      </div>
    );
  }

  // Ended screen
  if (endedByHost) {
    return (
      <div className="min-h-screen bg-[#071120] text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-[#0F2342] border border-slate-700 rounded-3xl p-8 text-center space-y-5 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
            <Check className="w-7 h-7 text-emerald-400" />
          </div>
          <div className="space-y-2">
            <h1 className="font-sora font-bold text-xl text-white">Classroom Session Ended</h1>
            <p className="text-sm font-semibold text-amber-300">{classroom.title}</p>
            <p className="text-xs text-slate-300">
              Host: {classroom.teacherName} • {classroom.subject} ({classroom.gradeLevel})
            </p>
          </div>
          <button
            onClick={onExit}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-sora font-bold text-xs transition cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Pre-Join Lobby (Google Meet / Zoom style)
  if (!joined) {
    return (
      <div className="min-h-screen bg-[#071120] text-slate-100 flex flex-col">
        <header className="border-b border-slate-800/80 bg-[#0B1D3A]/80 backdrop-blur-md px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onExit}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 transition cursor-pointer"
              aria-label="Back to iLearnit-365"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-sora font-bold text-sm text-white truncate">iLearnit-365 Live Classroom</span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  <ShieldCheck className="w-3 h-3" /> Private Room
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono truncate">Code: {classroom.code}</p>
            </div>
          </div>

          <button
            onClick={handleCopyInviteLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold border border-slate-600/80 transition cursor-pointer shrink-0"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-300" />}
            <span>{copiedLink ? 'Copied!' : 'Copy Invite Link'}</span>
          </button>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Video Preview Card */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-[#0F2342] border border-slate-700 shadow-2xl flex items-center justify-center">
              <video
                ref={localVideoPreviewRef}
                autoPlay
                muted
                playsInline
                className={`w-full h-full object-cover scale-x-[-1] ${hasLocalVideo ? 'opacity-100' : 'opacity-0 absolute inset-0'}`}
              />
              {!hasLocalVideo && (
                <div className="text-center space-y-3 p-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 border-2 border-blue-300/60 text-white flex items-center justify-center text-2xl font-sora font-bold mx-auto shadow-xl">
                    {getInitials(displayName || 'G')}
                  </div>
                  <div>
                    <p className="font-sora font-bold text-sm text-white">Ready to join {classroom.gradeLevel} session</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {camOn ? 'Your camera will turn on when you click Join.' : 'Camera is currently muted.'}
                    </p>
                  </div>
                </div>
              )}

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-950/75 text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {classroom.status === 'live' ? 'LIVE NOW' : 'READY'}
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/90 text-slate-950">
                  {classroom.gradeLevel}
                </span>
              </div>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMicOn((m) => !m)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center border transition cursor-pointer shadow-lg ${
                    micOn
                      ? 'bg-slate-900/80 hover:bg-slate-800 text-white border-white/20'
                      : 'bg-rose-600 hover:bg-rose-500 text-white border-rose-400'
                  }`}
                  aria-label={micOn ? 'Mute microphone' : 'Unmute microphone'}
                >
                  {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setCamOn((c) => !c)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center border transition cursor-pointer shadow-lg ${
                    camOn
                      ? 'bg-slate-900/80 hover:bg-slate-800 text-white border-white/20'
                      : 'bg-rose-600 hover:bg-rose-500 text-white border-rose-400'
                  }`}
                  aria-label={camOn ? 'Turn off camera' : 'Turn on camera'}
                >
                  {camOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {classroom.notes && (
              <div className="p-4 rounded-2xl bg-[#0F2342]/80 border border-slate-700/80 text-xs text-slate-300 space-y-1">
                <span className="font-mono uppercase text-[10px] text-amber-300 font-bold">Session Agenda</span>
                <p className="leading-relaxed">{classroom.notes}</p>
              </div>
            )}
          </div>

          {/* Join Details Card */}
          <form
            onSubmit={handleJoinClassroom}
            className="lg:col-span-5 bg-[#0F2342] border border-slate-700 rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-amber-300 font-semibold">
                <BookOpen className="w-4 h-4" />
                <span>{classroom.subject}</span>
              </div>
              <h1 className="font-sora font-bold text-xl sm:text-2xl text-white leading-snug">{classroom.title}</h1>
              <p className="text-xs text-slate-300">
                Hosted by <strong className="text-white">{classroom.teacherName}</strong>
              </p>
            </div>

            {classroom.invitedStudents.length > 0 && (
              <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-700/80 space-y-2">
                <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block">
                  Invited Junior School Students ({classroom.invitedStudents.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {classroom.invitedStudents.map((inv) => (
                    <span
                      key={inv.id}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-200 text-[11px] font-semibold"
                    >
                      <GraduationCap className="w-3 h-3" /> {inv.name} ({inv.gradeLevel})
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Your Display Name</label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g., Adaeze Okafor or Dr. Sarah Jenkins"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Joining As</label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value === 'teacher' ? 'teacher' : 'student')}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher (Host)</option>
                  </select>
                </div>

                {selectedRole === 'student' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Class Level</label>
                    <select
                      value={gradeLevel}
                      onChange={(e) => setGradeLevel(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value="JSS1">JSS1</option>
                      <option value="JSS2">JSS2</option>
                      <option value="JSS3">JSS3</option>
                      <option value="SSS1">SSS1</option>
                      <option value="SSS2">SSS2</option>
                      <option value="SSS3">SSS3</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-sora font-bold text-sm shadow-xl transition cursor-pointer flex items-center justify-center gap-2"
            >
              <Video className="w-4 h-4" />
              <span>Join Live Classroom</span>
            </button>

            <p className="text-[11px] text-center text-slate-400">
              Includes live HD video, screen sharing, shared whiteboard, raised hands, and real-time chat.
            </p>
          </form>
        </main>
      </div>
    );
  }

  // Active Zoom / Google Meet-style Studio
  const totalTiles = 1 + remoteParticipants.length;
  const gridClass =
    totalTiles === 1
      ? 'grid-cols-1 max-w-4xl mx-auto'
      : totalTiles === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : totalTiles <= 4
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="h-screen w-screen bg-[#071120] text-slate-100 flex flex-col overflow-hidden relative">
      {/* Top Bar */}
      <header className="shrink-0 h-14 px-4 bg-[#0B1D3A] border-b border-slate-800 flex items-center justify-between gap-3 z-20">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-blue-600/20 border border-blue-400/40 flex items-center justify-center shrink-0">
            <Video className="w-4 h-4 text-blue-300" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-sora font-bold text-sm text-white truncate">{classroom.title}</h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-500/20 text-rose-300 border border-rose-500/40 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                LIVE
              </span>
              <span className="hidden md:inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/20 text-amber-200 border border-amber-400/30 shrink-0">
                {classroom.subject} • {classroom.gradeLevel}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[10px] font-mono text-slate-400">
              <span>{classroom.code}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" /> {formatDuration(elapsedSeconds)}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1">
                {wsStatus === 'connected' ? (
                  <>
                    <Wifi className="w-3 h-3 text-emerald-400" /> Connected
                  </>
                ) : (
                  <>
                    <WifiOff className="w-3 h-3 text-amber-400" /> Reconnecting...
                  </>
                )}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopyInviteLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold border border-slate-700 transition cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-300" />}
            <span className="hidden sm:inline">{copiedLink ? 'Copied Link' : 'Copy Link'}</span>
          </button>

          {selectedRole === 'teacher' && (
            <button
              onClick={() => {
                setInviteFeedback(null);
                setShowInviteModal(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Invite More</span>
            </button>
          )}
        </div>
      </header>

      {/* Notice toast */}
      {mediaNotice && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-xl bg-[#0F2342]/95 border border-blue-400/40 text-xs text-slate-100 font-semibold shadow-2xl backdrop-blur-md">
          {mediaNotice}
        </div>
      )}

      {/* Main Content Area: Stage + Optional Drawer */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative">
        {/* Floating emoji reactions */}
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-30 h-48 overflow-hidden">
          {reactions.map((r) => (
            <div
              key={r.id}
              style={{ left: `${r.leftPercent}%` }}
              className="absolute bottom-0 flex flex-col items-center animate-bounce"
            >
              <span className="text-4xl drop-shadow-lg">{r.emoji}</span>
              <span className="px-2 py-0.5 rounded-full bg-slate-950/80 text-[10px] font-semibold text-white mt-0.5">
                {r.name}
              </span>
            </div>
          ))}
        </div>

        {/* Center Stage */}
        <div className="flex-1 flex flex-col min-w-0 p-3 sm:p-4 overflow-y-auto pb-24">
          {stageMode === 'whiteboard' ? (
            <div className="flex-1 flex flex-col bg-[#0B1D3A] border border-slate-700/90 rounded-2xl overflow-hidden shadow-2xl min-h-[380px]">
              <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-700 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <PenTool className="w-4 h-4 text-amber-300" />
                  <span className="font-sora font-bold text-xs text-white">Shared Interactive Whiteboard</span>
                  <span className="text-[10px] text-emerald-300 font-mono hidden sm:inline">Live synced</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {WHITEBOARD_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        setIsEraser(false);
                        setBrushColor(c);
                      }}
                      className={`w-6 h-6 rounded-full border-2 cursor-pointer transition ${
                        !isEraser && brushColor === c ? 'border-white scale-110' : 'border-slate-600'
                      }`}
                      style={{ backgroundColor: c }}
                      aria-label={`Select color ${c}`}
                    />
                  ))}
                  <input
                    type="range"
                    min={2}
                    max={14}
                    value={brushSize}
                    onChange={(e) => setBrushSize(Number(e.target.value))}
                    className="w-20 accent-amber-400"
                    aria-label="Brush size"
                  />
                  <button
                    type="button"
                    onClick={() => setIsEraser((v) => !v)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
                      isEraser
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-slate-800 text-slate-200 border-slate-600 hover:bg-slate-700'
                    }`}
                  >
                    <Eraser className="w-3.5 h-3.5" /> Eraser
                  </button>
                  <button
                    type="button"
                    onClick={handleClearWhiteboard}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/40 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear
                  </button>
                </div>
              </div>
              <div className="flex-1 relative min-h-[320px]">
                <canvas
                  ref={canvasRef}
                  width={1280}
                  height={720}
                  onPointerDown={handleBoardPointerDown}
                  onPointerMove={handleBoardPointerMove}
                  onPointerUp={handleBoardPointerUp}
                  onPointerLeave={handleBoardPointerUp}
                  className="w-full h-full touch-none cursor-crosshair block"
                />
              </div>
            </div>
          ) : spotlightParticipant ? (
            <div className="flex-1 flex flex-col lg:flex-row gap-3 min-h-0">
              <div className="flex-1 min-h-[280px]">
                <RemoteVideoTile
                  participant={spotlightParticipant}
                  stream={remoteStreams[spotlightParticipant.peerId]}
                  isSpotlight
                />
              </div>
              <div className="lg:w-64 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto shrink-0">
                {/* Self mini tile */}
                <div className="relative rounded-2xl overflow-hidden bg-[#0F2342] border border-slate-700 aspect-video shrink-0 w-52 lg:w-full flex items-center justify-center">
                  <video
                    ref={localVideoPreviewRef}
                    autoPlay
                    muted
                    playsInline
                    className={`w-full h-full object-cover ${screenSharing ? '' : 'scale-x-[-1]'} ${
                      hasLocalVideo ? 'opacity-100' : 'opacity-0 absolute inset-0'
                    }`}
                  />
                  {!hasLocalVideo && (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-sora font-bold flex items-center justify-center">
                      {getInitials(displayName)}
                    </div>
                  )}
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/75 text-[11px] font-semibold text-white">
                    You ({displayName})
                  </span>
                </div>

                {remoteParticipants
                  .filter((p) => p.peerId !== spotlightParticipant.peerId)
                  .map((p) => (
                    <div key={p.peerId} className="w-52 lg:w-full shrink-0">
                      <RemoteVideoTile participant={p} stream={remoteStreams[p.peerId]} />
                    </div>
                  ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-center gap-4">
              <div className={`grid ${gridClass} gap-3 sm:gap-4 w-full`}>
                {/* Self Video Tile */}
                <div
                  className={`relative rounded-2xl overflow-hidden bg-[#0F2342] border transition-all ${
                    handRaised
                      ? 'border-amber-400 ring-2 ring-amber-400/50'
                      : screenSharing
                      ? 'border-cyan-400 ring-2 ring-cyan-400/40'
                      : 'border-blue-500/50'
                  } aspect-video min-h-[200px] flex items-center justify-center shadow-xl`}
                >
                  <video
                    ref={localVideoPreviewRef}
                    autoPlay
                    muted
                    playsInline
                    className={`w-full h-full ${screenSharing ? 'object-contain bg-slate-950' : 'object-cover scale-x-[-1]'} ${
                      hasLocalVideo ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
                    }`}
                  />

                  {!hasLocalVideo && (
                    <div className="flex flex-col items-center justify-center gap-2.5 p-4">
                      <div
                        className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-sora font-bold shadow-xl border-2 ${
                          selectedRole === 'teacher'
                            ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 border-amber-200/70'
                            : 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-blue-300/60'
                        }`}
                      >
                        {getInitials(displayName)}
                      </div>
                      <span className="text-xs text-slate-300 font-medium">
                        {camOn ? 'Camera starting...' : 'Camera off'}
                      </span>
                    </div>
                  )}

                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
                        selectedRole === 'teacher'
                          ? 'bg-amber-500/20 text-amber-200 border-amber-400/50'
                          : 'bg-blue-500/20 text-blue-100 border-blue-400/40'
                      }`}
                    >
                      {selectedRole === 'teacher' ? 'Host • You' : `You • ${gradeLevel}`}
                    </span>
                    {screenSharing && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/90 text-slate-950 flex items-center gap-1">
                        <MonitorUp className="w-3 h-3" /> Sharing Screen
                      </span>
                    )}
                  </div>

                  {handRaised && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[11px] font-bold flex items-center gap-1 shadow-md animate-bounce">
                      <Hand className="w-3.5 h-3.5" /> Hand raised
                    </div>
                  )}

                  <div className="absolute bottom-2.5 left-2.5 flex items-center gap-2">
                    <div className="px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-md border border-white/10 text-white text-xs font-semibold flex items-center gap-1.5">
                      {micOn ? (
                        <Mic className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <MicOff className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      )}
                      <span>{selfParticipant.name} (You)</span>
                    </div>
                  </div>
                </div>

                {/* Remote Participant Tiles */}
                {remoteParticipants.map((p) => (
                  <RemoteVideoTile key={p.peerId} participant={p} stream={remoteStreams[p.peerId]} />
                ))}
              </div>

              {/* Waiting hint when only 1 person in the room */}
              {remoteParticipants.length === 0 && (
                <div className="max-w-xl mx-auto w-full bg-[#0F2342]/80 border border-slate-700/80 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="font-sora font-bold text-xs text-white flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      Waiting for {selectedRole === 'teacher' ? 'invited student(s)' : 'teacher / classmate'} to join
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Share the invite link so the other party sees you live immediately.
                    </p>
                  </div>
                  <button
                    onClick={handleCopyInviteLink}
                    className="shrink-0 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? 'Link Copied' : 'Copy Share Link'}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Side Drawer (Participants / Chat) */}
        {drawerTab && (
          <aside className="w-full sm:w-80 shrink-0 bg-[#0B1D3A] border-l border-slate-800 flex flex-col absolute sm:relative inset-0 sm:inset-auto z-30 pb-20 sm:pb-0">
            <div className="p-3 border-b border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl flex-1">
                <button
                  onClick={() => setDrawerTab('participants')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition ${
                    drawerTab === 'participants' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" /> People ({Math.max(1, participants.length)})
                </button>
                <button
                  onClick={() => setDrawerTab('chat')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition relative ${
                    drawerTab === 'chat' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Chat
                  {unreadChatCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                      {unreadChatCount}
                    </span>
                  )}
                </button>
              </div>
              <button
                onClick={() => setDrawerTab(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                aria-label="Close panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {drawerTab === 'participants' ? (
              <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block mb-2">
                    In Classroom Now ({Math.max(1, participants.length)})
                  </span>
                  <div className="space-y-2">
                    {(participants.length > 0 ? participants : [selfParticipant]).map((p) => (
                      <div
                        key={p.peerId}
                        className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                              p.role === 'teacher'
                                ? 'bg-amber-500 text-slate-950'
                                : 'bg-blue-600 text-white'
                            }`}
                          >
                            {getInitials(p.name)}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white truncate">
                              {p.name} {p.peerId === selfPeerId ? '(You)' : ''}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              {p.role === 'teacher' ? 'Host Teacher' : p.gradeLevel || 'Student'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {p.handRaised && <Hand className="w-3.5 h-3.5 text-amber-400" />}
                          {p.micOn ? (
                            <Mic className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <MicOff className="w-3.5 h-3.5 text-rose-400" />
                          )}
                          {p.camOn ? (
                            <Video className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <VideoOff className="w-3.5 h-3.5 text-slate-500" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {classroom.invitedStudents.length > 0 && (
                  <div>
                    <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block mb-2">
                      Invited List ({classroom.invitedStudents.length})
                    </span>
                    <div className="space-y-1.5">
                      {classroom.invitedStudents.map((inv) => {
                        const isOnline = participants.some(
                          (p) =>
                            p.userId.toLowerCase() === inv.id.toLowerCase() ||
                            p.name.toLowerCase() === inv.name.toLowerCase()
                        );
                        return (
                          <div
                            key={inv.id}
                            className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/80 flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0">
                              <p className="font-semibold text-slate-200 truncate">{inv.name}</p>
                              <p className="text-[10px] text-slate-500">{inv.gradeLevel}</p>
                            </div>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                isOnline
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-slate-800 text-slate-400'
                              }`}
                            >
                              {isOnline ? 'Joined' : 'Invited'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
                  {chatMessages.length === 0 ? (
                    <div className="text-center py-10 text-xs text-slate-400 space-y-1">
                      <MessageSquare className="w-6 h-6 text-slate-600 mx-auto" />
                      <p>No messages yet.</p>
                      <p className="text-[11px] text-slate-500">Say hello or share a question.</p>
                    </div>
                  ) : (
                    chatMessages.map((msg) => {
                      const isSelf = msg.senderName === displayName && msg.senderRole === selectedRole;
                      return (
                        <div
                          key={msg.id}
                          className={`p-2.5 rounded-xl text-xs space-y-1 border ${
                            isSelf
                              ? 'bg-blue-600/20 border-blue-500/40 ml-4'
                              : 'bg-slate-900/80 border-slate-800 mr-4'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[10px]">
                            <span
                              className={`font-bold ${
                                msg.senderRole === 'teacher' ? 'text-amber-300' : 'text-blue-300'
                              }`}
                            >
                              {msg.senderName}
                            </span>
                            <span className="text-slate-500 font-mono">
                              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-slate-100 leading-relaxed break-words">{msg.text}</p>
                        </div>
                      );
                    })
                  )}
                  <div ref={chatEndRef} />
                </div>

                <form onSubmit={handleSendChat} className="p-3 border-t border-slate-800 flex items-center gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-400"
                  />
                  <button
                    type="submit"
                    disabled={!chatInput.trim()}
                    className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white cursor-pointer transition"
                    aria-label="Send message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Bottom Floating Zoom / Google Meet Control Dock */}
      <footer className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 max-w-[96vw]">
        <div className="bg-[#0B1D3A]/95 backdrop-blur-xl border border-slate-700/90 rounded-2xl px-3 py-2 shadow-2xl flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
          <button
            onClick={handleToggleMic}
            className={`px-3 py-2.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-semibold transition cursor-pointer shrink-0 ${
              micOn ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-600 hover:bg-rose-500 text-white'
            }`}
            title={micOn ? 'Mute microphone' : 'Unmute microphone'}
          >
            {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            <span className="hidden sm:inline">{micOn ? 'Mute' : 'Unmute'}</span>
          </button>

          <button
            onClick={handleToggleCam}
            className={`px-3 py-2.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-semibold transition cursor-pointer shrink-0 ${
              camOn ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-rose-600 hover:bg-rose-500 text-white'
            }`}
            title={camOn ? 'Stop video' : 'Start video'}
          >
            {camOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
            <span className="hidden sm:inline">{camOn ? 'Video' : 'Start Cam'}</span>
          </button>

          <button
            onClick={handleToggleScreenShare}
            className={`px-3 py-2.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-semibold transition cursor-pointer shrink-0 ${
              screenSharing
                ? 'bg-cyan-500 text-slate-950'
                : 'bg-slate-800 hover:bg-slate-700 text-white'
            }`}
            title="Share screen"
          >
            {screenSharing ? <MonitorOff className="w-4 h-4" /> : <MonitorUp className="w-4 h-4" />}
            <span className="hidden sm:inline">{screenSharing ? 'Stop Share' : 'Share'}</span>
          </button>

          <button
            onClick={() => setStageMode((m) => (m === 'whiteboard' ? 'video' : 'whiteboard'))}
            className={`px-3 py-2.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-semibold transition cursor-pointer shrink-0 ${
              stageMode === 'whiteboard'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-800 hover:bg-slate-700 text-white'
            }`}
            title="Toggle shared whiteboard"
          >
            <PenTool className="w-4 h-4" />
            <span className="hidden sm:inline">Board</span>
          </button>

          <button
            onClick={handleToggleHand}
            className={`px-3 py-2.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-semibold transition cursor-pointer shrink-0 ${
              handRaised
                ? 'bg-amber-400 text-slate-950'
                : 'bg-slate-800 hover:bg-slate-700 text-white'
            }`}
            title="Raise hand"
          >
            <Hand className="w-4 h-4" />
            <span className="hidden sm:inline">{handRaised ? 'Lower' : 'Hand'}</span>
          </button>

          <div className="relative shrink-0">
            <button
              onClick={() => setShowReactionsMenu((v) => !v)}
              className="px-3 py-2.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-semibold bg-slate-800 hover:bg-slate-700 text-white transition cursor-pointer"
              title="Send reaction"
            >
              <Smile className="w-4 h-4" />
              <span className="hidden sm:inline">React</span>
            </button>

            {showReactionsMenu && (
              <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#0F2342] border border-slate-600 rounded-2xl p-2 flex items-center gap-1 shadow-2xl z-50">
                {REACTION_EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleSendReaction(emoji)}
                    className="w-10 h-10 rounded-xl hover:bg-slate-700 text-xl transition cursor-pointer"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setDrawerTab((t) => (t === 'participants' ? null : 'participants'))}
            className={`px-3 py-2.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-semibold transition cursor-pointer shrink-0 ${
              drawerTab === 'participants'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 hover:bg-slate-700 text-white'
            }`}
            title="Participants"
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">People ({Math.max(1, participants.length)})</span>
          </button>

          <button
            onClick={() => setDrawerTab((t) => (t === 'chat' ? null : 'chat'))}
            className={`relative px-3 py-2.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-semibold transition cursor-pointer shrink-0 ${
              drawerTab === 'chat'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 hover:bg-slate-700 text-white'
            }`}
            title="Chat"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">Chat</span>
            {unreadChatCount > 0 && (
              <span className="absolute -top-1 -right-1 px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[9px] font-bold">
                {unreadChatCount}
              </span>
            )}
          </button>

          <div className="w-px h-8 bg-slate-700 mx-0.5 shrink-0" />

          <button
            onClick={handleLeaveClass}
            className="px-3.5 py-2.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold bg-rose-600 hover:bg-rose-500 text-white transition cursor-pointer shrink-0"
            title="Leave classroom"
          >
            <PhoneOff className="w-4 h-4" />
            <span className="hidden sm:inline">Leave</span>
          </button>

          {selectedRole === 'teacher' && (
            <button
              onClick={handleEndClass}
              className="px-3.5 py-2.5 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold bg-rose-950 hover:bg-rose-900 text-rose-200 border border-rose-500/50 transition cursor-pointer shrink-0"
              title="End class for all participants"
            >
              <Power className="w-4 h-4" />
              <span className="hidden sm:inline">End All</span>
            </button>
          )}
        </div>
      </footer>

      {/* Teacher Invite More Students Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0F2342] border border-slate-700 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h2 className="font-sora font-bold text-base text-white">Invite Students to Live Class</h2>
                <p className="text-[11px] text-slate-400">
                  Selected students receive an instant notification &amp; shared link.
                </p>
              </div>
              <button
                onClick={() => setShowInviteModal(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {inviteFeedback && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs text-emerald-200 font-semibold">
                {inviteFeedback}
              </div>
            )}

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={inviteSearch}
                onChange={(e) => setInviteSearch(e.target.value)}
                placeholder="Search junior school students..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500"
              />
            </div>

            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {inviteDirectory.map((st) => {
                const alreadyInvited = classroom.invitedStudents.some(
                  (inv) =>
                    inv.id.toLowerCase() === st.id.toLowerCase() ||
                    inv.name.toLowerCase() === st.name.toLowerCase()
                );
                return (
                  <div
                    key={st.id}
                    className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{st.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {st.gradeLevel} {st.email ? `• ${st.email}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={alreadyInvited || inviteBusy}
                      onClick={() => handleInviteStudent(st)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition shrink-0 cursor-pointer ${
                        alreadyInvited
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-default'
                          : 'bg-blue-600 hover:bg-blue-500 text-white'
                      }`}
                    >
                      {alreadyInvited ? 'Invited ✓' : 'Invite'}
                    </button>
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleInviteCustomStudent} className="pt-3 border-t border-slate-800 space-y-2.5">
              <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block">
                Invite Another Student by Name
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  value={customInviteName}
                  onChange={(e) => setCustomInviteName(e.target.value)}
                  placeholder="Student name"
                  className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                />
                <input
                  type="email"
                  value={customInviteEmail}
                  onChange={(e) => setCustomInviteEmail(e.target.value)}
                  placeholder="Email (optional)"
                  className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                />
                <select
                  value={customInviteGrade}
                  onChange={(e) => setCustomInviteGrade(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
                >
                  <option value="JSS1">JSS1</option>
                  <option value="JSS2">JSS2</option>
                  <option value="JSS3">JSS3</option>
                  <option value="SSS1">SSS1</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={inviteBusy || !customInviteName.trim()}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs cursor-pointer transition"
              >
                Send Invitation
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
