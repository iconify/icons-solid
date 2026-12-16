import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zkn8wzkji.css';
import '../../css/z/z9c14cbpt.css';
import '../../css/m/mhq125bvj.css';
import '../../css/n/nib7j-b2p.css';
import '../../css/a/ap1n6di_b.css';
import '../../css/u/uw2_mtbzk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="zkn8wzkji"/><path class="wm-shine z9c14cbpt"/><path class="mhq125bvj wm-k"/><path class="nib7j-b2p wm-a"/><path class="ap1n6di_b wm-s"/><path class="uw2_mtbzk wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lunar-drum"} {...others} />);
}

export default Component;
