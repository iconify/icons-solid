import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u2n7n3r7e.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ug441vpla.css';
import '../../css/t/t5vt4koid.css';
import '../../css/j/jdz2fxvxp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary u2n7n3r7e"/><g class="dt0cm9dhy primary"><path class="ug441vpla"/><path class="t5vt4koid"/><path class="jdz2fxvxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:print-portrait-long-duo"} {...others} />);
}

export default Component;
