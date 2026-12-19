import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jnke2cbjf.css';
import '../../css/q/q_n49z9qi.css';
import '../../css/r/r0wly8bcx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jnke2cbjf"/><path class="q_n49z9qi"/><path class="r0wly8bcx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-text-bold"} {...others} />);
}

export default Component;
