import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/gspchdbyi.css';
import '../../css/b/by9q1pb4h.css';
import '../../css/w/w6gpm6nmm.css';
import '../../css/h/h3p967vjg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGUGxDtbkA" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="gspchdbyi"/></mask></defs><g mask="url(#SVGUGxDtbkA)"><path class="by9q1pb4h"/></g><path class="w6gpm6nmm"/><path class="h3p967vjg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:office-chair"} {...others} />);
}

export default Component;
