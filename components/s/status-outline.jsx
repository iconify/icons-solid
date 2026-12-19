import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/te23sn-rr.css';
import '../../css/b/bq1uy9b1i.css';
import '../../css/z/zyhl7ynhj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="te23sn-rr"/><path class="bq1uy9b1i"/><path class="zyhl7ynhj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:status-outline"} {...others} />);
}

export default Component;
