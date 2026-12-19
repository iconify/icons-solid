import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vz1t5jb2g.css';
import '../../css/c/cahhk5bnq.css';
import '../../css/o/ou8_i9boj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vz1t5jb2g"/><path class="cahhk5bnq"/><path class="ou8_i9boj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ship-bold"} {...others} />);
}

export default Component;
