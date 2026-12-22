import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.f0w3ke8ph {
  fill: currentColor;
  d: path("M4 3v1h16V3a1 1 0 0 1 2 0v4a1 1 0 0 1-2 0V6h-2v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6H4v1a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m10 8h-4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2m0 4h-4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2");
}
</style><path class="f0w3ke8ph"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:towel-fill"} {...others} />);
}

export default Component;
