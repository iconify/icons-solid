import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b2b_zfb0l.css';
import '../../css/g/ghq9dlbdl.css';
import '../../css/g/g0yvusbne.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="b2b_zfb0l"/><path class="ghq9dlbdl"/><path class="g0yvusbne"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-user-outline"} {...others} />);
}

export default Component;
