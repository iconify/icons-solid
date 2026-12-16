import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.b47e1cbfh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.152 27.065c.362-.94 1.1-1.4 1.8-1.118c.7.28 1.186 1.232 1.186 2.318m2.8 1.698c.362-.94 1.1-1.4 1.8-1.118c.7.28 1.186 1.232 1.186 2.318");
}

.k-s-3fbag {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6.218 34.197L24.058 44.5V24.032L6.218 13.729zM24.058 44.5l17.724-10.229V13.803L24.058 24.032z");
}

.nv0nutl8w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m6.218 13.729l17.84 10.303l17.724-10.229L23.942 3.5z");
}
</style><path class="nv0nutl8w"/><path class="k-s-3fbag"/><path class="b47e1cbfh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:opentofu"} {...others} />);
}

export default Component;
