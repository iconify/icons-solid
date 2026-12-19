import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rahjg77-c.css';
import '../../css/j/j-mkjk_cn.css';
import '../../css/y/yfik5wbdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rahjg77-c"/><path class="j-mkjk_cn"/><path class="yfik5wbdp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:login-outline"} {...others} />);
}

export default Component;
