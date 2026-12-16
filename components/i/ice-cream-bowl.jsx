import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yj3ff3vqj.css';
import '../../css/a/at1uk3bbx.css';
import '../../css/j/jx22fuhce.css';
import '../../css/y/yrjgg2bvg.css';
import '../../css/r/r1s75ccpy.css';
import '../../css/h/hegv3jlip.css';
import '../../css/x/xikh6abjy.css';
import '../../css/i/i322labyf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k yj3ff3vqj"/><path class="at1uk3bbx wm-a"/><path class="jx22fuhce wm-deco"/><path class="wm-k yrjgg2bvg"/><path class="r1s75ccpy wm-a"/><path class="hegv3jlip wm-shadow"/><path class="wm-shine xikh6abjy"/><path class="i322labyf wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:ice-cream-bowl"} {...others} />);
}

export default Component;
