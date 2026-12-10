import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.a5wemabtu {
  d: path("M5 11.5v-3h4v3");
}

.g18ctfakn {
  d: path("M15 11.5v-3h4v3");
}

.j-rfgxbdg {
  d: path("M5 11.5h14l-7 7Z");
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}

.u5zu0hbft {
  fill: currentColor;
  d: path("M5 11.5h14l-7 7Z");
  opacity: var(--svg-opacity--0-2, 0.2);
  stroke: none;
}
</style><g class="s0phu2bbs"><path class="u5zu0hbft"/><path class="j-rfgxbdg"/><path class="a5wemabtu"/><path class="g18ctfakn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconmind:nappy-duotone-bold"} {...others} />);
}

export default Component;
