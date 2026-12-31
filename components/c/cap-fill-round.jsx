import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.izrzcvbtw {
  fill: currentColor;
  d: path("M13 4v1.054A9.005 9.005 0 0 1 21 14v.409a17.99 17.99 0 0 0-18 0V14a9.006 9.006 0 0 1 8-8.946V4a1 1 0 0 1 2 0m9 13.509V18a3.01 3.01 0 0 1-3 3a3 3 0 0 1-1.59-.452a10.2 10.2 0 0 0-2.595-1.153A10.2 10.2 0 0 0 12 19a10.2 10.2 0 0 0-5.411 1.549A3 3 0 0 1 5 21a3.01 3.01 0 0 1-3-3v-.491a15.99 15.99 0 0 1 20 0");
}
</style><path class="izrzcvbtw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cap-fill-round"} {...others} />);
}

export default Component;
