import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jx1cjjs_r.css';
import '../../css/b/beqadqclv.css';
import '../../css/p/p6age_fja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jx1cjjs_r"/><path class="beqadqclv"/><path class="p6age_fja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tree-bold"} {...others} />);
}

export default Component;
