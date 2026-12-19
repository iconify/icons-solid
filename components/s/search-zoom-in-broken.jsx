import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_pmqpftd.css';
import '../../css/l/l_n39mbhw.css';
import '../../css/x/xnripfbvz.css';
import '../../css/w/w9kh1ac4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z_pmqpftd"/><path class="l_n39mbhw"/><path class="xnripfbvz"/><path class="w9kh1ac4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-in-broken"} {...others} />);
}

export default Component;
