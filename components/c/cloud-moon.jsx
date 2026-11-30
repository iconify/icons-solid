import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/rdog7zbtu.css';
import '../../css/q/qqucxn7ui.css';
import '../../css/r/r5y99fbsc.css';
import '../../css/f/f19bzpbup.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG3WZKhs6w" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="rdog7zbtu"/></mask><mask id="SVGukVUfcND" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="qqucxn7ui"/></mask></defs><g mask="url(#SVGukVUfcND)"><g mask="url(#SVG3WZKhs6w)"><path class="r5y99fbsc"/></g></g><path class="f19bzpbup"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cloud-moon"} {...others} />);
}

export default Component;
