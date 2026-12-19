import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ed9p74z8i.css';
import '../../css/u/uzg0ddjea.css';
import '../../css/d/dxcm5ccro.css';
import '../../css/j/j2serr3at.css';
import '../../css/p/pv8ds5edf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ed9p74z8i"/><path class="uzg0ddjea"/><path class="dxcm5ccro"/><path class="j2serr3at"/><path class="pv8ds5edf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:icon-icx-broken"} {...others} />);
}

export default Component;
