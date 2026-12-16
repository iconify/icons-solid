import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/d/dcx87-svy.css';
import '../../css/z/zkoe5nbtf.css';
import '../../css/f/f6n8u83nu.css';
import '../../css/k/kdnxb4b2f.css';
import '../../css/d/dq91v6ben.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="dcx87-svy wm-shadow"/><path class="wm-shadow zkoe5nbtf"/><path class="f6n8u83nu wm-shadow"/><path class="kdnxb4b2f wm-k"/><path class="dq91v6ben wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:croissant"} {...others} />);
}

export default Component;
