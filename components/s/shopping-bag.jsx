import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/zaeds6hcm.css';
import '../../css/f/fbx858ndq.css';
import '../../css/k/kdbpgtbth.css';
import '../../css/z/zhp44ob5s.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGiK6Ek3aq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="zaeds6hcm"/></mask><mask id="SVG9C5HleMo" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fbx858ndq"/></mask></defs><g mask="url(#SVG9C5HleMo)"><g mask="url(#SVGiK6Ek3aq)"><path class="kdbpgtbth"/></g></g><path class="zhp44ob5s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:shopping-bag"} {...others} />);
}

export default Component;
