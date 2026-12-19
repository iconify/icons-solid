import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sq8zu8bsw.css';
import '../../css/v/vvt_yr4cw.css';
import '../../css/z/zierkmxwh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="sq8zu8bsw"/><path class="vvt_yr4cw"/><path class="zierkmxwh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-outline"} {...others} />);
}

export default Component;
