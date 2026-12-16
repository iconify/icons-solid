import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/i2xloxbob.css';
import '../../css/m/mtkxlnlck.css';
import '../../css/l/lvk83nb7b.css';
import '../../css/q/q2o9d176l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="i2xloxbob wm-k"/><path class="mtkxlnlck wm-shadow"/><path class="lvk83nb7b wm-k"/><path class="q2o9d176l wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bed-double-engrave"} {...others} />);
}

export default Component;
