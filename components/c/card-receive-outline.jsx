import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/regrhun4m.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/v/vusha3bag.css';
import '../../css/s/s_p_5fzfj.css';
import '../../css/z/zrgx3gtvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="regrhun4m"/><path class="y8koknbkr"/><path class="is8r5ibtx"/><path class="vusha3bag"/><path class="s_p_5fzfj"/><path class="zrgx3gtvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-receive-outline"} {...others} />);
}

export default Component;
