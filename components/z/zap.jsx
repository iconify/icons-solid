import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sdr78ccbi.css';
import '../../css/y/yibe47byp.css';
import '../../css/w/w9s-ff7az.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGwqRBOcAZ" clipPathUnits="userSpaceOnUse"><path class="sdr78ccbi"/></clipPath></defs><path class="yibe47byp"/><g clip-path="url(#SVGwqRBOcAZ)"><path class="w9s-ff7az"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:zap"} {...others} />);
}

export default Component;
