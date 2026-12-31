import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hs7t0dbfb.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/b/b2j05hb1n.css';
import '../../css/t/tynygwbhs.css';
import '../../css/j/jjelkmb8h.css';
import '../../css/s/smx8hse4e.css';
import '../../css/p/pnxc1eb0x.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGBt0yvbMP" clipPathUnits="userSpaceOnUse"><path class="hs7t0dbfb"/></clipPath><mask id="SVGlZtdddcO" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="b2j05hb1n"/></mask></defs><g mask="url(#SVGlZtdddcO)"><path class="tynygwbhs"/></g><g clip-path="url(#SVGBt0yvbMP)" mask="url(#SVGlZtdddcO)"><path class="jjelkmb8h"/></g><g mask="url(#SVGlZtdddcO)"><path class="smx8hse4e"/></g><path class="pnxc1eb0x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:image-off"} {...others} />);
}

export default Component;
