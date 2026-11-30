import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/f/f_k02wbmw.css';
import '../../css/m/mgotucnta.css';
import '../../css/l/lrcz7d3tb.css';
import '../../css/m/mnkf69nob.css';
import '../../css/o/obsfwjsad.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGHDX3YdNb" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="f_k02wbmw"/></mask><mask id="SVGgZx0nbCl" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="mgotucnta"/></mask></defs><g mask="url(#SVGgZx0nbCl)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGHDX3YdNb)"><path class="lrcz7d3tb"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="mnkf69nob"/><path transform="translate(-.664 -.664)scale(1.083)" class="obsfwjsad"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:playing-cards"} {...others} />);
}

export default Component;
