import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/d/dagc2ebsm.css';
import '../../css/o/oog5cwoqr.css';
import '../../css/m/m61-eqbsa.css';
import '../../css/s/sy5peybxn.css';
import '../../css/v/v1xfm2bmf.css';
import '../../css/c/c0iartljs.css';
import '../../css/g/ggj46ebud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="dagc2ebsm"/><path class="oog5cwoqr"/><path class="m61-eqbsa"/><path class="sy5peybxn"/><path class="v1xfm2bmf"/><path class="c0iartljs"/><path class="ggj46ebud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-tick-outline"} {...others} />);
}

export default Component;
