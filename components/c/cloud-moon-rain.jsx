import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/c/cy8zd9gya.css';
import '../../css/i/i_5sjqbnx.css';
import '../../css/o/ogc-unaxe.css';
import '../../css/i/ia3d3ac9x.css';
import '../../css/c/c5eiko5vw.css';
import '../../css/w/wj8yrmr3h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGlTSF8bxZ" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="cy8zd9gya"/></mask></defs><g mask="url(#SVGlTSF8bxZ)"><path class="i_5sjqbnx"/></g><path class="ogc-unaxe"/><path class="ia3d3ac9x"/><path class="c5eiko5vw"/><path class="wj8yrmr3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-moon-rain"} {...others} />);
}

export default Component;
