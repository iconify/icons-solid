import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yw2wdncae.css';
import '../../css/e/exvhpqbza.css';
import '../../css/n/nohstyjau.css';
import '../../css/s/swg0xc21k.css';
import '../../css/e/e_fqkbzea.css';
import '../../css/n/nzxcvpb4k.css';
import '../../css/v/vcgfzf_kq.css';
import '../../css/o/oiougjkoj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="yw2wdncae"/><path class="exvhpqbza"/><path class="nohstyjau"/><path class="swg0xc21k"/><path class="e_fqkbzea"/><path class="nzxcvpb4k"/><path class="vcgfzf_kq"/><path class="oiougjkoj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:buliding-twotone"} {...others} />);
}

export default Component;
