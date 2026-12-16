import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q2gwzbycm.css';
import '../../css/l/l9q4_zbky.css';
import '../../css/b/bh9ns5j_w.css';
import '../../css/i/ihe-_ricp.css';
import '../../css/q/qo5t3sb0l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="q2gwzbycm wm-shadow"/><path class="l9q4_zbky wm-shadow"/><path class="bh9ns5j_w"/><path class="ihe-_ricp"/><path class="qo5t3sb0l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:flask-round"} {...others} />);
}

export default Component;
