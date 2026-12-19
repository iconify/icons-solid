import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z15eqwb2b.css';
import '../../css/i/ile1xqb1x.css';
import '../../css/j/jbxlrgbvx.css';
import '../../css/c/cnsscxbal.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z15eqwb2b"/><path class="ile1xqb1x"/><path class="jbxlrgbvx"/><path class="cnsscxbal"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-plus-bulk"} {...others} />);
}

export default Component;
