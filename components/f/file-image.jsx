import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xw6b58_de.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/e/ezrvpw_vu.css';
import '../../css/d/ddcd0b0ap.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVG50ZsGvpt" clipPathUnits="userSpaceOnUse"><path class="xw6b58_de"/></clipPath></defs><path class="k9uuk5biv"/><g clip-path="url(#SVG50ZsGvpt)"><path class="ezrvpw_vu"/></g><path class="ddcd0b0ap"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:file-image"} {...others} />);
}

export default Component;
