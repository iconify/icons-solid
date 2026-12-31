import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.m3gjdzb3n {
  fill: currentColor;
  d: path("M3.293 17.707a.999.999 0 1 1 1.414-1.414L6 17.586V4a1 1 0 0 1 2 0v13.586l1.293-1.293a.999.999 0 1 1 1.414 1.414l-3 3a1 1 0 0 1-1.414 0ZM14 6a3 3 0 1 1 6 0v2a3 3 0 1 1-6 0Zm2 0v2a1 1 0 0 0 2 0V6a1 1 0 0 0-2 0m.667 12.982A3 3 0 1 1 20 16a5.9 5.9 0 0 1-.633 2.683A5.9 5.9 0 0 1 17.6 20.8a1 1 0 0 1-1.2-1.6q.138-.104.267-.218m1.04-3.689a.999.999 0 1 0-1.414 1.414a.999.999 0 1 0 1.414-1.414");
}
</style><path class="m3gjdzb3n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:sort-0-9-fill-round"} {...others} />);
}

export default Component;
