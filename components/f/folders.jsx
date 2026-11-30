import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/f/fnzs95bma.css';
import '../../css/i/ivkim9gmb.css';
import '../../css/s/si5vcwbrg.css';
import '../../css/n/nge4-wb8w.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGNfOQV7xX" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fnzs95bma"/></mask><mask id="SVG3sweZbfe" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ivkim9gmb"/></mask></defs><g mask="url(#SVG3sweZbfe)"><g mask="url(#SVGNfOQV7xX)"><path class="si5vcwbrg"/></g></g><path class="nge4-wb8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:folders"} {...others} />);
}

export default Component;
