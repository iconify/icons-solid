import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hs7t0dbfb.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/ziy85ibfo.css';
import '../../css/t/tynygwbhs.css';
import '../../css/j/jjelkmb8h.css';
import '../../css/s/smx8hse4e.css';
import '../../css/j/jek48ub4z.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGBt0yvbMP" clipPathUnits="userSpaceOnUse"><path class="hs7t0dbfb"/></clipPath><mask id="SVGkxIwFdZd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ziy85ibfo"/></mask></defs><g mask="url(#SVGkxIwFdZd)"><path class="tynygwbhs"/></g><g clip-path="url(#SVGBt0yvbMP)" mask="url(#SVGkxIwFdZd)"><path class="jjelkmb8h"/></g><g mask="url(#SVGkxIwFdZd)"><path class="smx8hse4e"/></g><path class="jek48ub4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:image-off"} {...others} />);
}

export default Component;
