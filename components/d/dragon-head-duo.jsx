import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mjdp8uzga.css';
import '../../css/l/l5v29db2a.css';
import '../../css/x/x79s1_vjn.css';
import '../../css/e/edyij_teo.css';
import '../../css/r/ru5b2b1hm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mjdp8uzga"/><path class="l5v29db2a wm-s"/><path class="x79s1_vjn"/><path class="edyij_teo wm-a"/><circle class="ru5b2b1hm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:dragon-head-duo"} {...others} />);
}

export default Component;
