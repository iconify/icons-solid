import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qn9u4kocl.css';
import '../../css/r/rnj40l_4s.css';
import '../../css/d/dd5fgccfp.css';
import '../../css/p/ps7ql3fre.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qn9u4kocl"/><path class="rnj40l_4s"/><path class="dd5fgccfp"/><path class="ps7ql3fre"/><path class="ew6244cld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bucket-square-outline"} {...others} />);
}

export default Component;
