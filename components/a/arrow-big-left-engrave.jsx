import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pcxwb6kiz.css';
import '../../css/x/x5ipc682a.css';
import '../../css/x/x7w_abykk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="pcxwb6kiz"/><path class="wm-shadow x5ipc682a"/><path class="x7w_abykk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-big-left-engrave"} {...others} />);
}

export default Component;
