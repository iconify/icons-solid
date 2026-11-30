import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/f/fyq9vobmu.css';
import '../../css/s/s68s_87zt.css';
import '../../css/m/mo_hrebtm.css';
import '../../css/h/hgzytbc8s.css';
import '../../css/x/xj_6w0x_m.css';
import '../../css/x/xf6_gwz5v.css';
import '../../css/q/qsm12xbth.css';
import '../../css/x/xu44sbcrw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGzptx8bUz" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="fyq9vobmu"/><path class="s68s_87zt"/></mask><mask id="SVG281YIbSe" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="s68s_87zt"/></mask></defs><g mask="url(#SVGzptx8bUz)"><path class="mo_hrebtm"/></g><g mask="url(#SVGzptx8bUz)"><path class="hgzytbc8s"/></g><g mask="url(#SVGzptx8bUz)"><path class="xj_6w0x_m"/></g><g mask="url(#SVGzptx8bUz)"><path class="xf6_gwz5v"/></g><g mask="url(#SVG281YIbSe)"><path class="qsm12xbth"/></g><path class="xu44sbcrw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fire-truck"} {...others} />);
}

export default Component;
