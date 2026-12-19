import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h2kiq-bhp.css';
import '../../css/c/c4-06jbcj.css';
import '../../css/r/r96k98b7d.css';
import '../../css/h/hr5p3dbau.css';
import '../../css/a/a_v3o0wlb.css';
import '../../css/c/ccfadfbkl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h2kiq-bhp"/><path class="c4-06jbcj"/><path class="r96k98b7d"/><path class="hr5p3dbau"/><path class="a_v3o0wlb"/><path class="ccfadfbkl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:personalcard-bulk"} {...others} />);
}

export default Component;
