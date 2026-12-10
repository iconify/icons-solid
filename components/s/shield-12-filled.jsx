import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":12,"height":12};
const content = `<style>.hycggcbnj {
  fill: currentColor;
  d: path("M5.995 11c-.05 0-.1 0-.15-.02c-.18-.06-4.345-1.45-4.345-4.983V2.986c0-.27.21-.48.47-.5c.02 0 1.662-.11 3.765-1.411c.16-.1.37-.1.53 0c2.103 1.31 3.755 1.41 3.765 1.41c.26.02.47.23.47.501v3.011c0 3.522-4.175 4.923-4.355 4.983c-.05.02-.1.02-.15.02");
}
</style><path class="hycggcbnj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:shield-12-filled"} {...others} />);
}

export default Component;
