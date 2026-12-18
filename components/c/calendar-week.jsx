import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/l/lywhrp4mm.css';
import '../../css/l/l4mtfcl2y.css';
import '../../css/q/q48grmpge.css';
import '../../css/z/z26ou3bsi.css';
import '../../css/l/ldxt0bbrv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="lywhrp4mm"/><path class="l4mtfcl2y"/><path class="q48grmpge"/><path class="z26ou3bsi"/><path class="ldxt0bbrv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendar-week"} {...others} />);
}

export default Component;
