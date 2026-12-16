import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/svsyk2bqe.css';
import '../../css/d/dhau0jb_j.css';
import '../../css/u/urdsoyirw.css';
import '../../css/k/klalqjb5s.css';
import '../../css/p/pp783-bfu.css';
import '../../css/j/j10y_sbul.css';
import '../../css/k/k_sq1bc2u.css';
import '../../css/v/vicc33bvr.css';
import '../../css/a/azx2d2tww.css';
import '../../css/u/u218jygqs.css';
import '../../css/n/nk9zlvbro.css';
import '../../css/x/xr4mw3wtr.css';
import '../../css/e/e3o_49w-p.css';
import '../../css/l/l-8za503o.css';
import '../../css/y/y59i2sb2x.css';
import '../../css/d/de8az8bsu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><radialGradient id="SVGZ3M67cGQ" cx="12.03" cy="13.43" r="13.25" fx="8.82" fy="9.43" gradientUnits="userSpaceOnUse"><stop offset="0" class="svsyk2bqe"/><stop offset=".45" class="svsyk2bqe"/><stop offset="1" class="dhau0jb_j"/></radialGradient><radialGradient id="SVGLiUanc0T" cx="12.03" cy="13.74" r="12.44" gradientUnits="userSpaceOnUse"><stop offset="0" class="urdsoyirw"/><stop offset=".5" class="klalqjb5s"/><stop offset="1" class="pp783-bfu"/></radialGradient><radialGradient id="SVGlMcmKelr" cx="12.03" cy="12.97" r="12" gradientUnits="userSpaceOnUse"><stop offset="0" class="j10y_sbul"/><stop offset=".55" class="k_sq1bc2u"/><stop offset="1" class="vicc33bvr"/></radialGradient></defs><path fill="url(#SVGlMcmKelr)" class="azx2d2tww wm-deco"/><path class="u218jygqs wm-shadow"/><path fill="url(#SVGLiUanc0T)" class="nk9zlvbro wm-shine"/><path fill="url(#SVGZ3M67cGQ)" class="wm-k xr4mw3wtr"/><path class="e3o_49w-p wm-a"/><path class="l-8za503o wm-shine"/><path class="wm-deco y59i2sb2x"/><path class="de8az8bsu wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-halloween:list-video"} {...others} />);
}

export default Component;
