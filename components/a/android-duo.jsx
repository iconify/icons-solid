import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tv3xr3btm.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qtudatdba.css';
import '../../css/a/a8ik5805b.css';
import '../../css/q/qb6x5duor.css';
import '../../css/f/fshr-fels.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary tv3xr3btm"/><g class="dt0cm9dhy primary"><path class="qtudatdba"/><path class="a8ik5805b"/><path class="qb6x5duor"/><path class="fshr-fels"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:android-duo"} {...others} />);
}

export default Component;
