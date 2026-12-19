import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yzhxbyxrb.css';
import '../../css/m/m4slbqlxr.css';
import '../../css/e/eezhpityo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yzhxbyxrb"/><path class="m4slbqlxr"/><path class="eezhpityo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-horizontal-bold"} {...others} />);
}

export default Component;
