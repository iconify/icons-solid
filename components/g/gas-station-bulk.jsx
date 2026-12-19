import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/np4wwxb_s.css';
import '../../css/p/ptfsa7xlm.css';
import '../../css/t/tfkt88q3n.css';
import '../../css/i/ixusfmb5a.css';
import '../../css/e/e5cs33bso.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="np4wwxb_s"/><path class="ptfsa7xlm"/><path class="tfkt88q3n"/><path class="ixusfmb5a"/><path class="e5cs33bso"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gas-station-bulk"} {...others} />);
}

export default Component;
