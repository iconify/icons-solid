import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xeo0aac8q.css';
import '../../css/r/r0iu8_b3w.css';
import '../../css/l/lqr3dvb0o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow xeo0aac8q"/><path class="r0iu8_b3w wm-shadow"/><path class="lqr3dvb0o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:a-arrow-up"} {...others} />);
}

export default Component;
