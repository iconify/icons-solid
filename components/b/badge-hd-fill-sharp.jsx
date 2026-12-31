import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.qygu40b2a {
  fill: currentColor;
  d: path("M2 19V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1m5-4v-2h2v2a1 1 0 0 0 2 0V9a1 1 0 0 0-2 0v2H7V9a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0m6 0a1 1 0 0 0 1 1h1a4 4 0 0 0 0-8h-1a1 1 0 0 0-1 1Zm2-1v-4a2 2 0 1 1 0 4");
}
</style><path class="qygu40b2a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:badge-hd-fill-sharp"} {...others} />);
}

export default Component;
