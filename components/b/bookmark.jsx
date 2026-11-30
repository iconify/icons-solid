import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/d/dlwtv7v-e.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/d/db03e_bwl.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGRpTAncQc" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="dlwtv7v-e"/></mask></defs><path class="k9uuk5biv"/><g mask="url(#SVGRpTAncQc)"><path class="db03e_bwl"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:bookmark"} {...others} />);
}

export default Component;
