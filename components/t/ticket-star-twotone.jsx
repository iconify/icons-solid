import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgc2ttbtk.css';
import '../../css/t/tl0cws_xh.css';
import '../../css/d/dfwvd002i.css';
import '../../css/z/zx_e8abjn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xgc2ttbtk"/><path class="tl0cws_xh"/><path class="dfwvd002i"/><path class="zx_e8abjn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-star-twotone"} {...others} />);
}

export default Component;
