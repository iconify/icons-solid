import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/j/jiiv_-b5d.css';
import '../../css/q/qabujm62o.css';
import '../../css/l/lugo6_bho.css';
import '../../css/c/coy29zb9o.css';
import '../../css/c/cj7dycb0j.css';
import '../../css/a/al7h6-8fb.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG6VS1wbYI" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jiiv_-b5d"/></mask><mask id="SVG0lfRienG" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="qabujm62o"/></mask></defs><g mask="url(#SVG0lfRienG)"><g mask="url(#SVG6VS1wbYI)"><path class="lugo6_bho"/></g></g><path class="coy29zb9o"/><path class="cj7dycb0j"/><path class="al7h6-8fb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:brick-phone"} {...others} />);
}

export default Component;
