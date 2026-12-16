import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.zh4b4zs6k {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m6.25 5.5l10.5 6v11l-10.5-6zm12.5 6.5l10.5 6v11l-10.5-6zm0 13.5l10.5 6v11l-10.5-6zm23-13.5l-10.5 6v11l10.5-6z");
}
</style><path class="zh4b4zs6k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:hashicorp-terraform"} {...others} />);
}

export default Component;
