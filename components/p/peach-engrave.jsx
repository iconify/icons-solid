import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/j0xsqqb6z.css';
import '../../css/x/xb-38_-2l.css';
import '../../css/m/mqkdpt3im.css';
import '../../css/m/mrbjajj3q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="j0xsqqb6z"/><path class="wm-shadow xb-38_-2l"/><path class="mqkdpt3im"/><path class="mrbjajj3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:peach-engrave"} {...others} />);
}

export default Component;
