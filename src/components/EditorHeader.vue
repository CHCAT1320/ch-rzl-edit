<script setup lang="ts">
import { exportChart, loadMusic } from "../fileManager";
import { setLayout, setTheme, ui } from "../uiSettings";
import MenuButton from "./MenuButton.vue";

const emit = defineEmits<{
  (event: "back"): void;
  (event: "clone"): void;
}>();

function importMusic(): void {
  void loadMusic();
}
</script>

<template>
  <header>
    <button class="simpleButton headerLink" type="button" @click="emit('back')">返回</button>
    <button class="simpleButton" type="button" @click="importMusic">导入音乐</button>

    <MenuButton label="设置" width="260px">
      <div class="menuGroup">
        <span class="menuGroupTitle">外观</span>
        <div class="segment">
          <button type="button" :class="{ active: ui.theme === 'dark' }" @click="setTheme('dark')">暗色</button>
          <button type="button" :class="{ active: ui.theme === 'light' }" @click="setTheme('light')">亮色</button>
        </div>
      </div>
      <div class="menuGroup">
        <span class="menuGroupTitle">布局</span>
        <div class="segment">
          <button type="button" :class="{ active: ui.layout === 'left' }" @click="setLayout('left')">左侧栏</button>
          <button type="button" :class="{ active: ui.layout === 'classic' }" @click="setLayout('classic')">右侧经典</button>
        </div>
      </div>
    </MenuButton>

    <label class="headerCanvasControl" for="editingCanvasIndex">
      <span>当前 Canvas</span>
      <input id="editingCanvasIndex" type="number" min="0" max="99" step="1" value="0" />
      <button id="addCanvasButton" class="miniButton" type="button">新建 Canvas</button>
      <button id="deleteCanvasButton" class="miniButton" type="button">删除当前 Canvas</button>
    </label>

    <MenuButton label="编辑 Canvas 选项" width="300px">
      <label class="menuRow" for="chartSpeed">
        <span>流速</span>
        <input id="chartSpeed" type="number" min="0" max="30" step="0.1" value="3.5" />
      </label>
      <label class="menuRow" for="beatDensity">
        <span>横线密度</span>
        <input id="beatDensity" type="number" min="4" max="256" step="1" value="4" />
      </label>
      <label class="menuRow" for="verticalDensity">
        <span>竖线密度</span>
        <input id="verticalDensity" type="number" min="2" max="128" step="1" value="4" />
      </label>
      <label class="menuRow" for="editorXOffset">
        <span>编辑 X 偏移</span>
        <input id="editorXOffset" type="number" min="-2" max="2" step="0.01" value="0" />
      </label>
      <label class="menuRow" for="showCanvasIndex">
        <span>显示 Canvas Index</span>
        <input id="showCanvasIndex" type="checkbox" checked />
      </label>
    </MenuButton>

    <label class="headerCanvasControl" for="editObjectMode">
      <span>编辑对象</span>
      <select id="editObjectMode">
        <option value="lineNote">line&amp;note</option>
        <option value="canvasX">cvsMX</option>
        <option value="canvasY">cvsMY</option>
        <option value="canvasSpeed">cvsSpeed</option>
        <option value="canvasRotation">cvsRot</option>
        <option value="cameraX">cameraX</option>
        <option value="cameraY">cameraY</option>
        <option value="cameraScale">cameraScale</option>
        <option value="cameraRotation">cameraRot</option>
      </select>
    </label>

    <button class="simpleButton" type="button" @click="emit('clone')">多元素克隆</button>
    <button class="simpleButton" type="button" @click="exportChart">导出谱面</button>
  </header>
</template>
