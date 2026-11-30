import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e1lgwxxde.css';
import '../../css/f/f9kzq3bsb.css';
import '../../css/p/pmmmw7lvu.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGTTCb4cZR" clipPathUnits="userSpaceOnUse"><path class="e1lgwxxde"/></clipPath></defs><path class="f9kzq3bsb"/><g clip-path="url(#SVGTTCb4cZR)"><path class="pmmmw7lvu"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:glass-water"} {...others} />);
}

export default Component;
