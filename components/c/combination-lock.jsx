import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/p/p74z1pb5l.css';
import '../../css/g/gu-z8itdp.css';
import '../../css/q/qltf2abvu.css';
import '../../css/x/x-gfmzhel.css';
import '../../css/v/vgyc40_6r.css';
import '../../css/f/fbawevbho.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGSiHskdDi" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="p74z1pb5l"/></mask><mask id="SVG8w1GqcpX" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="gu-z8itdp"/></mask><mask id="SVGV6HTYbOV" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="qltf2abvu"/></mask></defs><g mask="url(#SVG8w1GqcpX)"><g mask="url(#SVGSiHskdDi)"><path class="x-gfmzhel"/></g></g><path class="vgyc40_6r"/><g mask="url(#SVGV6HTYbOV)"><path class="fbawevbho"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:combination-lock"} {...others} />);
}

export default Component;
