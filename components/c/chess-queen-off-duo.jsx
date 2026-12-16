import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dymwdzz3y.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cgpujnbpk.css';
import '../../css/a/a923nvt8m.css';
import '../../css/r/rh4-g_b3e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dymwdzz3y secondary"/><g class="dt0cm9dhy primary"><path class="cgpujnbpk"/><path class="a923nvt8m"/><path class="rh4-g_b3e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:chess-queen-off-duo"} {...others} />);
}

export default Component;
