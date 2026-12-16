import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/ianramewh.css';
import '../../css/p/pbj3bhbrt.css';
import '../../css/y/y13wmab6g.css';
import '../../css/d/dw6ivcb7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="ianramewh wm-a"/><path class="pbj3bhbrt wm-k"/><path class="wm-a y13wmab6g"/><path class="dw6ivcb7j wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:monitor-play-sketch"} {...others} />);
}

export default Component;
