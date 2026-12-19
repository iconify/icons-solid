import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/o/oibdcpbgn.css';
import '../../css/k/kn4pm77vv.css';
import '../../css/x/xtq1tkbsz.css';
import '../../css/x/xp0efccle.css';
import '../../css/y/y1r7zzrkb.css';
import '../../css/s/soutivb_z.css';
import '../../css/u/u4r1wbqwe.css';
import '../../css/g/g7ttsebqu.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="oibdcpbgn"/><path class="kn4pm77vv"/><path class="xtq1tkbsz"/><path class="xp0efccle"/><path class="y1r7zzrkb"/><path class="soutivb_z"/><path class="u4r1wbqwe"/><path class="g7ttsebqu"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bitcoin-btc"} {...others} />);
}

export default Component;
