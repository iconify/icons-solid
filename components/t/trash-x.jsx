import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/rrdr43bit.css';
import '../../css/f/fv6lsyb1l.css';
import '../../css/b/bb7lylbga.css';
import '../../css/h/h04laepag.css';
import '../../css/p/pxgkkn80s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="rrdr43bit wm-shadow"/><path class="fv6lsyb1l wm-shadow"/><path class="bb7lylbga"/><path class="h04laepag"/><path class="pxgkkn80s wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:trash-x"} {...others} />);
}

export default Component;
