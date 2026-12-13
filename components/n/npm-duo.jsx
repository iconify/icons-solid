import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p6oz89_kt.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fj903zb0t.css';
import '../../css/h/h600hkuik.css';
import '../../css/g/g8elvbdgp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p6oz89_kt secondary"/><g class="dt0cm9dhy primary"><path class="fj903zb0t"/><path class="h600hkuik"/><path class="g8elvbdgp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:npm-duo"} {...others} />);
}

export default Component;
