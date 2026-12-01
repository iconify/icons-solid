import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":32,"height":32};
const content = `<style>.guphndeza {
  fill: var(--svg-color--3e3e3e, #3e3e3e);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.m-9tibbot {
  stroke: var(--svg-color--fff, #fff);
  stroke-width: var(--svg-stroke-width--2-03px, 2.03px);
  d: path("m20.76 12.58l5.86 3.38v6.78l-5.86 3.38l-5.87-3.38v-6.78z");
}

.zjo2t7b4s {
  d: path("m20.76 8.85l9.09 5.25v10.5l-9.09 5.25l-9.09-5.25V14.1z");
}
</style><path class="guphndeza"/><path class="zjo2t7b4s"/><path class="m-9tibbot"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vscode-icons:folder-type-light-skill"} {...others} />);
}

export default Component;
