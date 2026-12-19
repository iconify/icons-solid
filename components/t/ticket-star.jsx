import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgc2ttbtk.css';
import '../../css/t/twdov45uv.css';
import '../../css/m/mjv52wb_w.css';
import '../../css/b/bf_d2nbda.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xgc2ttbtk"/><path class="twdov45uv"/><path class="mjv52wb_w"/><path class="bf_d2nbda"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-star"} {...others} />);
}

export default Component;
