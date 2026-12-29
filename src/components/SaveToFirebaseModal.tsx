// Soft post-first-lesson / post-placement Firebase signup prompt (replaces the initial login wall).
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { LANGS } from '../content';
import { useAuth } from '../lib/auth';
import { useNav } from '../nav';
import { useStore } from '../store';
import { C, shadow } from '../theme';
import { CTA, Mascot } from '../ui';

export function SaveToFirebaseModal({
  visible,
  onClose,
  context = 'lesson',
}: {
  visible: boolean;
  onClose: () => void;
  context?: 'lesson' | 'placement';
}) {
  const { s, set } = useStore();
  const auth = useAuth();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const ko = nl === 'ko';
  const L = LANGS[s.tl ?? 'zh'];

  if (!visible || !auth.enabled || auth.session) return null;

  const goSave = () => {
    set({ signupPromptSeen: true });
    onClose();
    nav.push({ name: 'login', promptReason: context === 'placement' ? 'post_placement' : 'post_lesson' });
  };

  const skipForNow = () => {
    set({ signupPromptSeen: true });
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={skipForNow}>
      <View style={{ flex: 1, backgroundColor: 'rgba(30, 20, 20, 0.5)', justifyContent: 'center', padding: 22 }}>
        <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 22, alignItems: 'center', ...shadow }}>
          <View style={{ position: 'absolute', right: 14, top: 14 }}>
            <Pressable onPress={skipForNow} hitSlop={10}>
              <Ionicons name="close" size={22} color={C.muted} />
            </Pressable>
          </View>
          <Mascot k={L.img.done} width={118} />
          <View style={{ backgroundColor: C.coralSoft, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, marginTop: 6 }}>
            <Text style={{ fontSize: 11.5, fontWeight: '800', color: C.coralText }}>
              {ko ? '☁️ Firebase 클라우드 자동 백업' : '☁️ Firebase Cloud Backup'}
            </Text>
          </View>
          <Text style={{ fontSize: 20, fontWeight: '800', color: C.text, textAlign: 'center', marginTop: 12, lineHeight: 27 }}>
            {ko ? '방금 쌓은 학습 기록을\nFirebase에 저장할까요?' : 'Save your progress\nto Firebase?'}
          </Text>
          <Text style={{ fontSize: 13.5, color: C.sub, textAlign: 'center', marginTop: 8, lineHeight: 20 }}>
            {context === 'placement'
              ? ko
                ? '방금 판정받은 레벨과 해금된 챕터, XP 기록이 기기를 바꿔도 안전하게 유지됩니다.'
                : 'Keep your placement level, unlocked chapters, and XP safely synced across devices.'
              : ko
                ? '방금 완료한 첫 레슨 XP와 연속 학습(Streak) 기록을 무료 계정으로 영구 저장해 두세요.'
                : 'Keep your first lesson XP and streak synced across devices with a free account.'}
          </Text>
          <View style={{ width: '100%', marginTop: 18, gap: 10 }}>
            <CTA label={ko ? 'Firebase에 기록 저장하기' : 'Save progress to Firebase'} icon="cloud-upload" onPress={goSave} />
            <Pressable onPress={skipForNow} style={{ alignItems: 'center', paddingVertical: 10 }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: C.sub }}>
                {ko ? '나중에 할게요 (이 기기에 임시 저장)' : 'Maybe later (stay on this device)'}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
