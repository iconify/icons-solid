import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q8kf0wb5c.css';
import '../../css/i/it329clyf.css';
import '../../css/t/tjhi5k62p.css';
import '../../css/f/fnjb47nkt.css';
import '../../css/k/kvybz2b0h.css';
import '../../css/w/wz9zn4eac.css';
import '../../css/s/sxa_62bgg.css';
import '../../css/k/k5am7bczp.css';
import '../../css/p/pjqqaqb6w.css';
import '../../css/v/v-0kyqcnl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q8kf0wb5c wm-shadow"/><path class="it329clyf wm-k"/><path class="tjhi5k62p wm-k"/><path class="fnjb47nkt wm-k"/><path class="kvybz2b0h wm-k"/><path class="wm-k wz9zn4eac"/><path class="sxa_62bgg wm-shine"/><path class="k5am7bczp wm-a"/><path class="pjqqaqb6w wm-s"/><path class="v-0kyqcnl wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:pencil-off"} {...others} />);
}

export default Component;
