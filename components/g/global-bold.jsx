import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ey581punn.css';
import '../../css/g/g309r96yi.css';
import '../../css/w/wimiidcta.css';
import '../../css/e/evlvsbv-o.css';
import '../../css/g/ggi9-5t5r.css';
import '../../css/m/mims_oben.css';
import '../../css/q/qhoa7j8-g.css';
import '../../css/p/p8mjuzb6v.css';
import '../../css/f/f2_zj8tgx.css';
import '../../css/f/fng6irbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g clip-path="url(#SVG6WNJNcPe)" class="cuyn6tgcc"><path class="ey581punn"/><path class="g309r96yi"/><path class="wimiidcta"/><path class="evlvsbv-o"/><path class="ggi9-5t5r"/><path class="mims_oben"/><path class="qhoa7j8-g"/><path class="p8mjuzb6v"/><path class="f2_zj8tgx"/></g><defs><clipPath id="SVG6WNJNcPe"><rect class="fng6irbns"/></clipPath></defs></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:global-bold"} {...others} />);
}

export default Component;
