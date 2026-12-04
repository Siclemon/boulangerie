<script setup lang="ts">

</script>

<template>
    <section>
        <header>
            <h2>
                <slot name="name"></slot>
            </h2>
            <slot name="headerButton"></slot>
        </header>
        <slot name="content"></slot>
    </section>
</template>

<style scoped>
section {
    border: 2px solid black;
    margin-bottom: 10px;

    header {
        background-color: var(--header-color);
        border-bottom: 2px solid black;
        width: 100%;
        height: 3rem;
        padding: 5px;
        display: flex;
        justify-content: space-between;
        box-sizing: border-box;

        h2 {
            font-size: 1.3rem;
            height: 100%;
            line-height: 1em;
            margin: 0;
            padding-top: 0.3em;
        }

        button {
            background-color: var(--header-color);
        }
    }
}
</style>