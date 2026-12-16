import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":48,"height":48};
const content = `<style>.h5u6o7bhz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 12.813c-8.372 0-15.16 1.657-15.16 3.7s6.788 3.7 15.16 3.7zm0-7.4c8.372 0 15.16 1.657 15.16 3.7s-6.788 3.7-15.16 3.7zm0 14.8c8.372 0 15.16 1.657 15.16 3.7s-6.788 3.7-15.16 3.7zm0 7.4c-8.372 0-15.16 1.657-15.16 3.7s6.788 3.7 15.16 3.7zm0 7.4c8.372 0 15.16 1.657 15.16 3.7s-6.788 3.7-15.16 3.7z");
}
</style><path class="h5u6o7bhz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"arcticons:hearapy"} {...others} />);
}

export default Component;
