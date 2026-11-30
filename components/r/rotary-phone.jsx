import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/i/iq07asbdo.css';
import '../../css/q/qaiklo1na.css';
import '../../css/v/vtwjnqb2r.css';
import '../../css/m/mtur_kb0j.css';
import '../../css/k/k7ijhkbah.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGeQK0QcyG" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="iq07asbdo"/></mask><mask id="SVGNDKjkbeL" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="qaiklo1na"/></mask></defs><g mask="url(#SVGeQK0QcyG)"><path class="vtwjnqb2r"/></g><path class="mtur_kb0j"/><g mask="url(#SVGNDKjkbeL)"><path class="k7ijhkbah"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:rotary-phone"} {...others} />);
}

export default Component;
