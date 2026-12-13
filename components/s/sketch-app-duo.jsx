import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/desd4_bre.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pfashkbfz.css';
import '../../css/m/m9c3g74ye.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="desd4_bre secondary"/><g class="dt0cm9dhy primary"><path class="pfashkbfz"/><path class="m9c3g74ye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:sketch-app-duo"} {...others} />);
}

export default Component;
