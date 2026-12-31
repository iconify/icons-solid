import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.wkvyaqzwe {
  fill: currentColor;
  d: path("M3 11h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2");
}
</style><path class="wkvyaqzwe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:minus-large-fill-round"} {...others} />);
}

export default Component;
