<script setup lang="ts">
/**
 * Ark の Toaster に中身の組み立てを入れたもの。アプリの根元に 1 つ置き、
 * createToaster() で作った toaster から toaster.success({ title }) のように出す。
 * 中身を自分で組みたいときは default slot（引数は toast）を渡す。
 *
 * Ark の既定の名前は英語（"Notifications, …" / "Dismiss notification"）なので日本語にする。
 *
 * 置いた場所ではなく body の直下に描画する（理由は @kohaku/react の toast.tsx）。
 * マウントするまでは置いた場所に描画する。最初から body に描画すると、サーバーが返す teleports の中身を
 * HTML に差し込んでいない利用側で、ハイドレーションに失敗する。
 */
import { Toast, Toaster, type CreateToasterReturn } from "@ark-ui/vue"
import { onMounted, ref } from "vue"

defineOptions({ inheritAttrs: false })
defineProps<{ toaster: CreateToasterReturn }>()

const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>

<template>
  <Teleport to="body" :disabled="!mounted">
    <Toaster :toaster="toaster" aria-label="通知" v-bind="$attrs" v-slot="t">
      <slot v-bind="t">
        <Toast.Root>
          <Toast.Title v-if="t.title != null">{{ t.title }}</Toast.Title>
          <Toast.Description v-if="t.description != null">{{ t.description }}</Toast.Description>
          <Toast.ActionTrigger v-if="t.action">{{ t.action.label }}</Toast.ActionTrigger>
          <Toast.CloseTrigger v-if="t.closable !== false" aria-label="通知を閉じる" />
        </Toast.Root>
      </slot>
    </Toaster>
  </Teleport>
</template>
