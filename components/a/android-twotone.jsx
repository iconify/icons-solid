import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/od49rebiw.css';
import '../../css/p/povu-5nyb.css';
import '../../css/n/nu7mq_buk.css';
import '../../css/b/bbkmlzb_q.css';
import '../../css/q/q10c8abtv.css';
import '../../css/x/x0x8nsi_e.css';
import '../../css/m/mdmweiimi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="od49rebiw"/><path class="povu-5nyb"/><path class="nu7mq_buk"/><path class="bbkmlzb_q"/><path class="q10c8abtv"/><path class="x0x8nsi_e"/><path class="mdmweiimi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:android-twotone"} {...others} />);
}

export default Component;
