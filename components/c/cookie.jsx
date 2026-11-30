import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/p/pzdw350bd.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/o/ojta_y7db.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGSvRXwrUv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="pzdw350bd"/></mask></defs><g mask="url(#SVGSvRXwrUv)"><path class="h9qe0ib-l"/></g><path class="ojta_y7db"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cookie"} {...others} />);
}

export default Component;
