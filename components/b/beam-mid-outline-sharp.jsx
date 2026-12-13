import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.jut3gmbxt {
  fill: currentColor;
  d: path("M19 12q0-1.69-.229-2.939q-.229-1.248-.523-2.123L5 9.575v4.83l13.248 2.637q.294-.875.523-2.123T19 12m1 0q0 1.844-.293 3.388t-.813 2.8L4 15.21V8.77l14.894-2.979q.514 1.247.81 2.797T20 12M5 9.575v4.83z");
}
</style><path class="jut3gmbxt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"material-symbols-light:beam-mid-outline-sharp"} {...others} />);
}

export default Component;
