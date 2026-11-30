import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t4p_68bgn.css';
import '../../css/s/sqfdws_dg.css';
import '../../css/t/tqi_kabmz.css';
import '../../css/u/uw7-d-nma.css';
import '../../css/k/k2mscx2gv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t4p_68bgn"/><path class="sqfdws_dg"/><path class="tqi_kabmz"/><path class="uw7-d-nma"/><path class="k2mscx2gv"/><path class="sqfdws_dg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:image-down-duotone"} {...others} />);
}

export default Component;
