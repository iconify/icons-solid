import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/nf2ljlb3x.css';
import '../../css/k/kk7ttkb0h.css';
import '../../css/c/c_lfo-b7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="nf2ljlb3x"/><path class="kk7ttkb0h"/><path class="c_lfo-b7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:kyber-network-knc-broken"} {...others} />);
}

export default Component;
