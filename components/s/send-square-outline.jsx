import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/e/eishpgbfq.css';
import '../../css/t/t08j5yq1u.css';
import '../../css/f/fxe_t0j1y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="eishpgbfq"/><path class="t08j5yq1u"/><path class="fxe_t0j1y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-square-outline"} {...others} />);
}

export default Component;
