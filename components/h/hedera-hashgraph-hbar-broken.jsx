import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vduztywre.css';
import '../../css/m/mq1tr3goi.css';
import '../../css/q/qb_yam79x.css';
import '../../css/b/bmbvncbkm.css';
import '../../css/u/uvukslrpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vduztywre"/><path class="mq1tr3goi"/><path class="qb_yam79x"/><path class="bmbvncbkm"/><path class="uvukslrpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hedera-hashgraph-hbar-broken"} {...others} />);
}

export default Component;
