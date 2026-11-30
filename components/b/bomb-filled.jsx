import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hovvzp7do.css';
import '../../css/i/ihm7d4bqr.css';
import '../../css/n/nki1bhbdg.css';
import '../../css/y/yaln4cclp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hovvzp7do"/><path class="ihm7d4bqr"/><path class="nki1bhbdg"/><path class="yaln4cclp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:bomb-filled"} {...others} />);
}

export default Component;
