import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.qsa4glhdf {
  fill: currentColor;
  d: path("M5 4h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-1.857l-1.883-4.394a1 1 0 0 0-.919-.606H9.659a1 1 0 0 0-.919.606L6.857 20H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3m.236 4.832a3 3 0 1 0 5.527 2.335a3 3 0 0 0-5.527-2.335M13 10a3 3 0 1 0 6 0a3 3 0 0 0-6 0");
}
</style><path class="qsa4glhdf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:cassette-fill"} {...others} />);
}

export default Component;
