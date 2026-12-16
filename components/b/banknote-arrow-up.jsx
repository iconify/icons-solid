import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/htyh7lb_i.css';
import '../../css/t/ttiz6cfoy.css';
import '../../css/q/qz_0-39ty.css';
import '../../css/h/h_8p27d2x.css';
import '../../css/v/v8-px7bec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="htyh7lb_i wm-shadow"/><path class="ttiz6cfoy"/><path class="qz_0-39ty"/><path class="h_8p27d2x"/><path class="v8-px7bec wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:banknote-arrow-up"} {...others} />);
}

export default Component;
