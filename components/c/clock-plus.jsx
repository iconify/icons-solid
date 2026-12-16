import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nsy-jh59y.css';
import '../../css/x/xgml-6bry.css';
import '../../css/w/wbalarbfj.css';
import '../../css/k/kp0ie0ydl.css';
import '../../css/l/l_4auy8xy.css';
import '../../css/m/mh58okbzz.css';
import '../../css/n/n_c6pzbfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="nsy-jh59y wm-shadow"/><path class="xgml-6bry"/><path class="wbalarbfj"/><path class="kp0ie0ydl"/><path class="l_4auy8xy"/><path class="mh58okbzz"/><path class="n_c6pzbfl wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:clock-plus"} {...others} />);
}

export default Component;
