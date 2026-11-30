import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/r2-zxacbu.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/i/i3ep-8_7g.css';
import '../../css/i/istlwu5gc.css';
import '../../css/t/t3htf_xtv.css';
import '../../css/w/wey85lbba.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGi3VFpe3N" clipPathUnits="userSpaceOnUse"><path class="r2-zxacbu"/></clipPath><mask id="SVGkA64OekD" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="i3ep-8_7g"/></mask></defs><g mask="url(#SVGkA64OekD)"><path class="istlwu5gc"/></g><g clip-path="url(#SVGi3VFpe3N)" mask="url(#SVGkA64OekD)"><path class="t3htf_xtv"/></g><path class="wey85lbba"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:wine"} {...others} />);
}

export default Component;
