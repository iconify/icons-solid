import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/ax2in4l7l.css';
import '../../css/z/z8i8lr66y.css';
import '../../css/h/hpyb3v0xg.css';
import '../../css/i/i0cs2lb-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ax2in4l7l"/><path class="wm-a z8i8lr66y"/><path class="hpyb3v0xg wm-k"/><path class="i0cs2lb-t wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-archive-sketch"} {...others} />);
}

export default Component;
