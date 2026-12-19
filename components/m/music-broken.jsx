import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dbhcfcbsq.css';
import '../../css/p/p3e3bob_e.css';
import '../../css/l/lg69ake_a.css';
import '../../css/r/rsjw6-9_o.css';
import '../../css/v/v9q2p6bdx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dbhcfcbsq"/><path class="p3e3bob_e"/><path class="lg69ake_a"/><path class="rsjw6-9_o"/><path class="v9q2p6bdx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-broken"} {...others} />);
}

export default Component;
