import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/u/unrcb6bwe.css';
import '../../css/p/pma_aokpw.css';
import '../../css/r/rmb4m8bbw.css';
import '../../css/n/n2dlkwb7b.css';
import '../../css/o/o79-6sbcs.css';
import '../../css/j/jmtni_b-w.css';
import '../../css/p/psrt25ipx.css';
import '../../css/x/x8bvfcbih.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="unrcb6bwe wm-shadow"/><path class="pma_aokpw wm-shadow"/><path class="rmb4m8bbw wm-shadow"/><path class="n2dlkwb7b wm-shadow"/><path class="o79-6sbcs wm-shadow"/><path class="jmtni_b-w wm-k"/><path class="psrt25ipx wm-a"/><path class="wm-s x8bvfcbih"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:sparkler"} {...others} />);
}

export default Component;
