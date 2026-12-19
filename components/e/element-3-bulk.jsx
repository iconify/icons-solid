import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ile1xqb1x.css';
import '../../css/f/f8pd37bfv.css';
import '../../css/j/jbxlrgbvx.css';
import '../../css/c/cnsscxbal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ile1xqb1x"/><path class="f8pd37bfv"/><path class="jbxlrgbvx"/><path class="cnsscxbal"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-3-bulk"} {...others} />);
}

export default Component;
