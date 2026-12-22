import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/k/kbu_q0bjv.css';
import '../../css/f/fcrke_p4c.css';
import '../../css/s/s8bwifblg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGDRFaXAAL" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="kbu_q0bjv"/></mask></defs><g mask="url(#SVGDRFaXAAL)"><path class="fcrke_p4c"/></g><path class="s8bwifblg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clouds"} {...others} />);
}

export default Component;
