import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ia5bao8ri.css';
import '../../css/n/nu2x_gbck.css';
import '../../css/z/zee3856mn.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGyck7tc8X" clipPathUnits="userSpaceOnUse"><path class="ia5bao8ri"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="nu2x_gbck"/><g clip-path="url(#SVGyck7tc8X)" transform="translate(-.664 -.664)scale(1.083)"><path class="zee3856mn"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:flask"} {...others} />);
}

export default Component;
