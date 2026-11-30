import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lqod10b_u.css';
import '../../css/i/i4bnfuiem.css';
import '../../css/l/l579irbip.css';
import '../../css/j/jin38zbxx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lqod10b_u"/><path class="i4bnfuiem"/><path class="l579irbip"/><path class="jin38zbxx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:crop-duotone"} {...others} />);
}

export default Component;
