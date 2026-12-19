import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/n/njjdvjfth.css';
import '../../css/f/fcryw8b-k.css';
import '../../css/p/paa_c5b4i.css';
import '../../css/b/bakqxeb6a.css';
import '../../css/r/r4_w-ubqk.css';
import '../../css/q/qlaa-6ztu.css';
import '../../css/n/nfm13db8z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="njjdvjfth"/><path class="fcryw8b-k"/><path class="paa_c5b4i"/><path class="bakqxeb6a"/><path class="r4_w-ubqk"/><path class="qlaa-6ztu"/><path class="nfm13db8z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-add-broken"} {...others} />);
}

export default Component;
