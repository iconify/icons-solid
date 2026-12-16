import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.v21l3cckn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.694 14.596h22.6v3.426h-22.6zm0 7.691V33.44h3.992v-4.12a2.515 2.515 0 0 1 5.03 0v4.12h4.556v-4.12a2.515 2.515 0 0 1 5.03 0v4.12h3.992V22.287z");
}
</style><path class="v21l3cckn"/><circle class="cpk0fnbgt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:swissquote"} {...others} />);
}

export default Component;
