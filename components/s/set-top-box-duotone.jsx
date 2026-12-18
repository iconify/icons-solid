import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nvdd_acxm {
  fill: currentColor;
  d: path("M17 10C17.5523 10 18 10.4477 18 11C18 11.5523 17.5523 12 17 12C16.4477 12 16 11.5523 16 11C16 10.4477 16.4477 10 17 10Z");
  stroke: none;
}

.u9s3szbft {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 5L20 5C21.6569 5 23 6.3431 23 8L23 14C23 15.6569 21.6569 17 20 17L4 17C2.3431 17 1 15.6569 1 14L1 8C1 6.3431 2.3431 5 4 5Z");
  stroke: none;
}

.zin-e9bcg {
  d: path("M6 16V18M18 16V18M6 11H11");
}
</style><g class="nrj6p8qat"><path class="u9s3szbft"/><path class="zin-e9bcg"/><path class="nvdd_acxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:set-top-box-duotone"} {...others} />);
}

export default Component;
