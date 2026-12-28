import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/ti22brbxw.css';
import '../../css/q/q9l63liaa.css';
import '../../css/g/gg-xpn1rl.css';
import '../../css/o/ouc2t2bsu.css';
import '../../css/b/bj_rw9gwn.css';
import '../../css/m/mlbpfbcgt.css';
import '../../css/w/w8s7t0ldg.css';
import '../../css/v/vme_1bbxs.css';
import '../../css/k/kbr20cbmo.css';
import '../../css/e/epg4jju2q.css';
import '../../css/y/yy1txnbbt.css';

const viewBox = {"width":512,"height":512};
const content = `<g transform="scale(1.21905)"><path class="ti22brbxw"/><path class="q9l63liaa"/><path class="gg-xpn1rl"/><path class="ouc2t2bsu"/><path class="bj_rw9gwn"/><path class="mlbpfbcgt"/><path class="w8s7t0ldg"/><path class="vme_1bbxs"/><path class="kbr20cbmo"/><path id="SVGlsrptbAD" class="epg4jju2q"/><use width="100%" height="100%" x="-20.1" y="-.6" href="#SVGlsrptbAD"/><path class="yy1txnbbt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:zw-1x1"} {...others} />);
}

export default Component;
