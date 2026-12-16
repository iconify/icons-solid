import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/wdxvvrb1b.css';
import '../../css/n/n8jf6uv2z.css';
import '../../css/j/jz5zsxbnw.css';
import '../../css/l/lgl-uvbki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wdxvvrb1b"/><path class="n8jf6uv2z wm-k"/><path class="jz5zsxbnw wm-k"/><path class="lgl-uvbki wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:contact-round-sketch"} {...others} />);
}

export default Component;
