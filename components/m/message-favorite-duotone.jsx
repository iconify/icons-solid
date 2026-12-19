import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gusl42k-i.css';
import '../../css/g/gn3r1nb5g.css';
import '../../css/g/gqgjv8b1s.css';
import '../../css/x/xgbe5ycle.css';
import '../../css/t/t8s-emv0j.css';
import '../../css/j/jlie4n20h.css';
import '../../css/c/cutuhbcip.css';
import '../../css/p/p9umo9bxx.css';
import '../../css/n/ndd_7mo4c.css';
import '../../css/g/g0u-efl8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gusl42k-i"/><path class="gn3r1nb5g"/><path class="gqgjv8b1s"/><path class="xgbe5ycle"/><path class="t8s-emv0j"/></g><path class="jlie4n20h"/><path class="cutuhbcip"/><path class="p9umo9bxx"/><path class="ndd_7mo4c"/><path class="g0u-efl8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-favorite-duotone"} {...others} />);
}

export default Component;
