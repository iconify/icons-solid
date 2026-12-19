import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tilrzdtxv.css';
import '../../css/q/q2lqjopyo.css';
import '../../css/f/f_0_181mk.css';
import '../../css/c/ckqly8b7v.css';
import '../../css/p/padj-2yxl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tilrzdtxv"/><path class="q2lqjopyo"/></g><path class="f_0_181mk"/><path class="ckqly8b7v"/><path class="padj-2yxl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-duotone"} {...others} />);
}

export default Component;
