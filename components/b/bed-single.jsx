import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/abm-pabof.css';
import '../../css/s/skfyzn-uk.css';
import '../../css/r/rcxmulrsn.css';
import '../../css/l/l0ay_5b3e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="abm-pabof"/><path class="skfyzn-uk"/><path class="rcxmulrsn"/><path class="l0ay_5b3e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bed-single"} {...others} />);
}

export default Component;
