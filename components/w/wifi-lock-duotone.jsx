import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/i/iotvv5u4i.css';
import '../../css/h/hj58pf7or.css';
import '../../css/b/b9tm66b8x.css';
import '../../css/j/j0aancbcc.css';
import '../../css/n/ntr6nk9rl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="iotvv5u4i"/><path class="hj58pf7or"/><path class="b9tm66b8x"/><path class="j0aancbcc"/><path class="ntr6nk9rl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wifi-lock-duotone"} {...others} />);
}

export default Component;
