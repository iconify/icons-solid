import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/g/gxquapbez.css';
import '../../css/x/xsne5kbpp.css';
import '../../css/v/vx2e_jngt.css';
import '../../css/c/c70taubux.css';
import '../../css/b/bp5usopvg.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGK2Y2b36H" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="gxquapbez"/></mask><mask id="SVGLqVt6cHI" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xsne5kbpp"/></mask></defs><g mask="url(#SVGLqVt6cHI)" transform="translate(-.664 -.664)scale(1.083)"><g mask="url(#SVGK2Y2b36H)"><path class="vx2e_jngt"/></g></g><path transform="translate(-.664 -.664)scale(1.083)" class="c70taubux"/><path transform="translate(-.664 -.664)scale(1.083)" class="bp5usopvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:external-link"} {...others} />);
}

export default Component;
