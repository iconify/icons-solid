import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ucqtc1zic.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ucqtc1zic"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:eclipse-vertx-logo-filled"} {...others} />);
}

export default Component;
