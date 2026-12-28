import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rou8sdb6e.css';
import '../../css/p/prfp6_iya.css';
import '../../css/q/qf7uambph.css';
import '../../css/i/ivfnq7bcj.css';
import '../../css/x/x66tcgqfw.css';
import '../../css/b/bl7j4i70x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rou8sdb6e"/><path class="prfp6_iya"/><path class="qf7uambph"/><path class="ivfnq7bcj"/><path class="x66tcgqfw"/><path class="bl7j4i70x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bot-visor"} {...others} />);
}

export default Component;
