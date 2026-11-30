import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/f/fyq9vobmu.css';
import '../../css/s/s68s_87zt.css';
import '../../css/g/g9cvmr_th.css';
import '../../css/i/ipl2ymlin.css';
import '../../css/t/t886566lc.css';
import '../../css/q/qsm12xbth.css';
import '../../css/x/xu44sbcrw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGzptx8bUz" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="fyq9vobmu"/><path class="s68s_87zt"/></mask><mask id="SVG281YIbSe" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="s68s_87zt"/></mask></defs><g mask="url(#SVGzptx8bUz)"><path class="g9cvmr_th"/></g><g mask="url(#SVGzptx8bUz)"><path class="ipl2ymlin"/></g><g mask="url(#SVGzptx8bUz)"><path class="t886566lc"/></g><g mask="url(#SVG281YIbSe)"><path class="qsm12xbth"/></g><path class="xu44sbcrw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:police-car"} {...others} />);
}

export default Component;
