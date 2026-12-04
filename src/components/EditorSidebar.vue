<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { ui } from "../uiSettings";
import EditorIcon, { type EditorIconName } from "./EditorIcon.vue";

interface TabDef {
  id: string;
  label: string;
  icon: EditorIconName;
}

const tabs: TabDef[] = [
  { id: "bpmPanel", label: "BPM", icon: "bpm" },
  { id: "themePanel", label: "主题", icon: "theme" },
  { id: "riztimePanel", label: "Riztime", icon: "riztime" },
  { id: "linePanel", label: "线条", icon: "line" },
  { id: "objectPanel", label: "对象", icon: "object" },
];

const activePanel = ref("bpmPanel");
const panelOpen = ref(true);
const isLeft = computed(() => ui.layout === "left");
const boardVisible = computed(() => (isLeft.value ? panelOpen.value : true));
const activeLabel = computed(() => tabs.find((tab) => tab.id === activePanel.value)?.label ?? "");

function redrawSoon(): void {
  void nextTick(() => requestAnimationFrame(() => window.dispatchEvent(new Event("resize"))));
}

function selectTab(id: string): void {
  if (isLeft.value && panelOpen.value && activePanel.value === id) {
    panelOpen.value = false;
    redrawSoon();
    return;
  }
  activePanel.value = id;
  panelOpen.value = true;
  redrawSoon();
}

watch(() => ui.layout, redrawSoon);
</script>

<template>
  <aside id="sideDock">
    <nav v-if="isLeft" class="dockRail" aria-label="编辑面板">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="dockTab"
        :class="{ active: panelOpen && activePanel === tab.id }"
        type="button"
        :title="tab.label"
        :aria-label="tab.label"
        @click="selectTab(tab.id)"
      >
        <EditorIcon :name="tab.icon" />
      </button>
    </nav>

    <div v-show="boardVisible" id="editBoard">
      <h2 class="editBoardTitle">{{ isLeft ? activeLabel : "编辑栏" }}</h2>
      <div class="audioWrap">
        <audio id="audio" class="audioDisabled" controls controlslist="nodownload" aria-disabled="true"></audio>
      </div>

      <div v-if="!isLeft" class="propertyTabs" role="tablist">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="propertyTab"
          :class="{ active: activePanel === tab.id }"
          type="button"
          @click="activePanel = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <section id="propertyEditor" class="propertyEditor" aria-label="谱面设置">
        <section id="bpmPanel" class="propertyPanel" :class="{ active: activePanel === 'bpmPanel' }">
          <label class="chartSpeedControl" for="baseBpm">
            <span>基础 BPM</span>
            <input id="baseBpm" type="number" min="1" max="999" step="0.01" />
          </label>
          <div class="listEditorHeader">
            <span>BPM 变化</span>
            <button id="addBpmShift" class="miniButton" type="button">添加</button>
          </div>
          <div id="bpmShiftList" class="listEditor"></div>
        </section>
        <section id="themePanel" class="propertyPanel" :class="{ active: activePanel === 'themePanel' }">
          <div class="listEditorHeader">
            <span>主题</span>
            <button id="addTheme" class="miniButton" type="button">添加</button>
          </div>
          <div id="themeList" class="listEditor"></div>
        </section>
        <section id="riztimePanel" class="propertyPanel" :class="{ active: activePanel === 'riztimePanel' }">
          <div class="listEditorHeader">
            <span>Riztime 设置</span>
            <button id="addChallenge" class="miniButton" type="button">添加</button>
          </div>
          <div id="challengeList" class="listEditor"></div>
        </section>
        <section id="linePanel" class="propertyPanel" :class="{ active: activePanel === 'linePanel' }">
          <div id="lineColorEditor" class="lineColorEditor">
            <div class="propertyEditorTitle">请先选中一条线</div>
            <div class="listEditorHeader">
              <span>线颜色关键帧</span>
              <button id="addLineColor" class="miniButton" type="button">添加</button>
            </div>
            <div id="lineColorList" class="listEditor"></div>
            <div class="listEditorHeader">
              <span>判定圈关键帧</span>
              <button id="addJudgeColor" class="miniButton" type="button">添加</button>
            </div>
            <div id="judgeColorList" class="listEditor"></div>
          </div>
        </section>
        <section id="objectPanel" class="propertyPanel" :class="{ active: activePanel === 'objectPanel' }">
          <div class="propertyEditorTitle">已选对象</div>
          <div id="selectedObjectForm" class="selectedObjectForm"></div>
        </section>
      </section>
    </div>
  </aside>
</template>
