import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/b2kjlhi9x.css';
import '../../css/g/g8ooh9hqr.css';
import '../../css/o/oq74n_nqh.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/z/z-g90cbyp.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGURjbKe2N" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="b2kjlhi9x"/><path class="g8ooh9hqr"/></mask><mask id="SVG1KPVRd4p" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="b2kjlhi9x"/></mask><clipPath id="SVG4sEkIevg" clipPathUnits="userSpaceOnUse"><path class="oq74n_nqh"/></clipPath></defs><g mask="url(#SVGURjbKe2N)"><path class="h9qe0ib-l"/></g><g clip-path="url(#SVG4sEkIevg)" mask="url(#SVG1KPVRd4p)"><path class="z-g90cbyp"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:chart-donut"} {...others} />);
}

export default Component;
