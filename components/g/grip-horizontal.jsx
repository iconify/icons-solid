import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ln01t1bxb.css';
import '../../css/m/mi2axdbbv.css';
import '../../css/l/l02c4kbio.css';
import '../../css/r/r0gavwggz.css';
import '../../css/d/doz78e4jv.css';
import '../../css/n/n8yqxfy8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ln01t1bxb"/><path class="mi2axdbbv"/><path class="l02c4kbio"/><path class="r0gavwggz"/><path class="doz78e4jv"/><path class="n8yqxfy8k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:grip-horizontal"} {...others} />);
}

export default Component;
