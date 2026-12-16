import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/r8hky6b9p.css';
import '../../css/w/w0gaju48f.css';
import '../../css/y/yyru89eax.css';
import '../../css/v/v8eqnor8s.css';
import '../../css/r/ribztnbaj.css';
import '../../css/u/uo0rbsb3s.css';
import '../../css/m/miknsv_yb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="r8hky6b9p wm-k"/><path class="w0gaju48f wm-a"/><path class="wm-s yyru89eax"/><path class="v8eqnor8s wm-shadow"/><path class="ribztnbaj wm-k"/><path class="uo0rbsb3s wm-a"/><path class="miknsv_yb wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:camera-plus-engrave"} {...others} />);
}

export default Component;
