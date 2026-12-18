import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/k/kmnr8jx4o.css';
import '../../css/s/sn50avbau.css';
import '../../css/g/gcfh-bjar.css';
import '../../css/l/lq0cj6bcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><circle class="kmnr8jx4o"/><path class="sn50avbau"/><path class="gcfh-bjar"/><path class="lq0cj6bcf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bowling"} {...others} />);
}

export default Component;
