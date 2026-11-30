import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pt41swenp.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/k45h-7boq.css';
import '../../css/w/w7fnjjbvp.css';
import '../../css/q/qi4czrbzz.css';
import '../../css/m/m8o_a2c4o.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGBjfsBdTG" clipPathUnits="userSpaceOnUse"><path class="pt41swenp"/></clipPath><mask id="SVGIXVaAcMA" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="k45h-7boq"/></mask></defs><g mask="url(#SVGIXVaAcMA)"><path class="w7fnjjbvp"/></g><path class="qi4czrbzz"/><g clip-path="url(#SVGBjfsBdTG)"><path class="m8o_a2c4o"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:lighthouse"} {...others} />);
}

export default Component;
