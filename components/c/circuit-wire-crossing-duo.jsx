import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r3wce57kk.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cuknax9ny.css';
import '../../css/e/e1qs_6z5x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r3wce57kk secondary"/><g class="dt0cm9dhy primary"><path class="cuknax9ny"/><path class="e1qs_6z5x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:circuit-wire-crossing-duo"} {...others} />);
}

export default Component;
