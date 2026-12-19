import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dxcm5ccro.css';
import '../../css/p/p7d7lmb4t.css';
import '../../css/e/ed9p74z8i.css';
import '../../css/u/uzg0ddjea.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="dxcm5ccro"/><path class="p7d7lmb4t"/><path class="ed9p74z8i"/><path class="uzg0ddjea"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:icon-icx-twotone"} {...others} />);
}

export default Component;
