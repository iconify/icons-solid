import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mxt8rknrf.css';
import '../../css/g/gea2ll9rf.css';
import '../../css/k/kmt8e4bwo.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGmVXxRbMa" clipPathUnits="userSpaceOnUse"><path class="mxt8rknrf"/></clipPath></defs><path class="gea2ll9rf"/><g clip-path="url(#SVGmVXxRbMa)"><path class="kmt8e4bwo"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:gem"} {...others} />);
}

export default Component;
