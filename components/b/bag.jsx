import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/i_kzouhkj.css';
import '../../css/k/ka52dobpf.css';
import '../../css/g/g6vr5tzqg.css';
import '../../css/k/k6yf0snhe.css';
import '../../css/u/uvwl6t84n.css';
import '../../css/d/dk7ma5pkz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="i_kzouhkj"/><path class="ka52dobpf"/><path class="g6vr5tzqg"/><path class="k6yf0snhe"/><path class="uvwl6t84n"/><path class="dk7ma5pkz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag"} {...others} />);
}

export default Component;
