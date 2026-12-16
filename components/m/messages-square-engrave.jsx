import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/wmk-rfb3k.css';
import '../../css/t/t9uwc0jmc.css';
import '../../css/r/r8p5x9tyo.css';
import '../../css/m/m883d4bwv.css';
import '../../css/z/zn7q-ccnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k wmk-rfb3k"/><path class="t9uwc0jmc wm-a"/><path class="r8p5x9tyo wm-shadow"/><path class="m883d4bwv wm-k"/><path class="wm-a zn7q-ccnq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:messages-square-engrave"} {...others} />);
}

export default Component;
