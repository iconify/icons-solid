import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/lnxtzxh1a.css';
import '../../css/v/vfmfabckk.css';
import '../../css/q/qadzjl4bq.css';
import '../../css/o/ol60j4fmr.css';
import '../../css/f/f5cf9ixua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="lnxtzxh1a wm-k"/><path class="vfmfabckk wm-s"/><path class="qadzjl4bq wm-shadow"/><path class="ol60j4fmr wm-k"/><path class="f5cf9ixua wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:user-round-check-engrave"} {...others} />);
}

export default Component;
