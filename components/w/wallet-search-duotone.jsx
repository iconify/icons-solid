import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cnuovxbxi.css';
import '../../css/k/kcjhmobwa.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/r/r_hpht-ag.css';
import '../../css/j/jccyk0_5t.css';
import '../../css/a/a28hbfbuc.css';
import '../../css/c/cbwbj-h1s.css';
import '../../css/a/a7v3m977k.css';
import '../../css/x/x2talacis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cnuovxbxi"/><path class="kcjhmobwa"/><path class="nlfqqub6j"/><path class="r_hpht-ag"/></g><path class="jccyk0_5t"/><path class="a28hbfbuc"/><path class="cbwbj-h1s"/><path class="a7v3m977k"/><path class="x2talacis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-search-duotone"} {...others} />);
}

export default Component;
