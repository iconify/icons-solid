import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oo85pfo-x.css';
import '../../css/z/z9n4faccj.css';
import '../../css/n/nw67smg1v.css';
import '../../css/y/yel5rqbla.css';
import '../../css/f/fu3adh8dk.css';
import '../../css/l/lt5k9bbby.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="oo85pfo-x wm-shadow"/><path class="z9n4faccj"/><path class="nw67smg1v"/><path class="yel5rqbla"/><path class="fu3adh8dk"/><path class="lt5k9bbby"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:castle"} {...others} />);
}

export default Component;
