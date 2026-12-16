import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fdtjcsl5p.css';
import '../../css/w/wj0bafbya.css';
import '../../css/e/epljghyqo.css';
import '../../css/m/mr4htebpu.css';
import '../../css/g/g-f8jso9b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="fdtjcsl5p"/><path class="wj0bafbya wm-k"/><path class="epljghyqo wm-s"/><path class="mr4htebpu wm-k"/><path class="g-f8jso9b wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:user-key-sketch"} {...others} />);
}

export default Component;
