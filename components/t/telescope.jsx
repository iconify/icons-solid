import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/v/vwaoisnbe.css';
import '../../css/j/jwf9f1bud.css';
import '../../css/c/c0vnqvbbl.css';
import '../../css/g/gb2tfivjw.css';
import '../../css/c/c5t1habjn.css';
import '../../css/c/cu-b4sb0w.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG1brI53Ig" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="vwaoisnbe"/></mask><mask id="SVGrj9VVcjg" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="jwf9f1bud"/></mask><clipPath id="SVGz1We93gE" clipPathUnits="userSpaceOnUse"><path class="c0vnqvbbl"/></clipPath></defs><g mask="url(#SVGrj9VVcjg)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVG1brI53Ig)"><path class="gb2tfivjw"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="c5t1habjn"/><g clip-path="url(#SVGz1We93gE)" transform="translate(-.664 -.664)scale(1.083)"><path class="cu-b4sb0w"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:telescope"} {...others} />);
}

export default Component;
