import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/ish849b4t.css';
import '../../css/m/m5sxvdvfc.css';
import '../../css/k/k4cd9qbmf.css';
import '../../css/a/a-e7nm5ri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ish849b4t"/><path class="m5sxvdvfc"/><path class="k4cd9qbmf"/><path class="a-e7nm5ri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:speedometer-broken"} {...others} />);
}

export default Component;
