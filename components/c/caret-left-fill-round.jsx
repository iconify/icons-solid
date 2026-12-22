import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cwtn4b8sp {
  fill: currentColor;
  d: path("M15 9v6a1.416 1.416 0 0 1-2.414 1L10 13.414a2 2 0 0 1 0-2.828L12.586 8A1.416 1.416 0 0 1 15 9");
}
</style><path class="cwtn4b8sp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:caret-left-fill-round"} {...others} />);
}

export default Component;
