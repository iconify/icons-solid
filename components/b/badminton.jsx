import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y77r8bcom.css';
import '../../css/m/mt9ir4b4y.css';
import '../../css/k/k8q4-p0bw.css';
import '../../css/s/sjtggb-gm.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGFnYmFbrh" clipPathUnits="userSpaceOnUse"><path class="y77r8bcom"/></clipPath></defs><path class="mt9ir4b4y"/><g clip-path="url(#SVGFnYmFbrh)"><path class="k8q4-p0bw"/></g><path class="sjtggb-gm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:badminton"} {...others} />);
}

export default Component;
