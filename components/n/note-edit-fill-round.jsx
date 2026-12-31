import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ng9jvxbnh {
  fill: currentColor;
  d: path("M15 4.586L16.586 3a2 2 0 0 1 2.828 0L21 4.586a2 2 0 0 1 0 2.828L19.414 9ZM6 12v3a3 3 0 0 0 3 3h3c.796 0 1.559-.316 2.121-.879l5.172-5.171a1 1 0 0 1 1.707.707V16a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h3.343a1.002 1.002 0 0 1 .707 1.707L6.879 9.879A3 3 0 0 0 6 12m2 0c0-.265.105-.52.293-.707L13.586 6L18 10.414l-5.293 5.293A1 1 0 0 1 12 16H9a1 1 0 0 1-1-1Z");
}
</style><path class="ng9jvxbnh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"coolicons:note-edit-fill-round"} {...others} />);
}

export default Component;
