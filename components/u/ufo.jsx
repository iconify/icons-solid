import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/byranl74z.css';
import '../../css/t/tjxbzg4kw.css';
import '../../css/f/fw_btqx4e.css';
import '../../css/c/c1j4dvbtu.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGNxAz8cBV" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="byranl74z"/></mask><mask id="SVGHJUIdeZl" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="tjxbzg4kw"/></mask></defs><g mask="url(#SVGHJUIdeZl)"><g mask="url(#SVGNxAz8cBV)"><path class="fw_btqx4e"/></g></g><path class="c1j4dvbtu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:ufo"} {...others} />);
}

export default Component;
