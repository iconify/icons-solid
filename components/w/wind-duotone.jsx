import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wwq_0sbkk.css';
import '../../css/z/zxm1f-byf.css';
import '../../css/f/f9kn23q_i.css';
import '../../css/u/uuy827u2a.css';
import '../../css/x/x_4pkxj1i.css';
import '../../css/g/ggs00rbhg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wwq_0sbkk"/><path class="zxm1f-byf"/><path class="f9kn23q_i"/><path class="uuy827u2a"/><path class="x_4pkxj1i"/><path class="ggs00rbhg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wind-duotone"} {...others} />);
}

export default Component;
