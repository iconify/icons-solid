import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kkmm286pv.css';
import '../../css/b/bjrfv6x1g.css';
import '../../css/b/bbf8ms-qe.css';
import '../../css/a/aepav8bqq.css';
import '../../css/m/muonkr_om.css';
import '../../css/b/b3iamgbcg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kkmm286pv"/><path class="bjrfv6x1g"/><path class="bbf8ms-qe"/><path class="aepav8bqq"/><path class="muonkr_om"/><path class="b3iamgbcg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:external-drive-outline"} {...others} />);
}

export default Component;
