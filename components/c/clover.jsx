import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/y/yhv9b63km.css';
import '../../css/m/m6mtr57ba.css';
import '../../css/h/hbxhwkasd.css';
import '../../css/m/mt95hbcla.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGMAzGXclj" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="yhv9b63km"/></mask><mask id="SVGWOrAQhcQ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="m6mtr57ba"/></mask></defs><g mask="url(#SVGWOrAQhcQ)"><g mask="url(#SVGMAzGXclj)"><path class="hbxhwkasd"/></g></g><path class="mt95hbcla"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:clover"} {...others} />);
}

export default Component;
