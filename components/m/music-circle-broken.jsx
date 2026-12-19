import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n9_-bvkuy.css';
import '../../css/k/kan30vhww.css';
import '../../css/q/qn0qh2cwy.css';
import '../../css/f/ff7uzcb3i.css';
import '../../css/c/c4pnnpilr.css';
import '../../css/b/bs844dz6p.css';
import '../../css/i/iac9yvsqy.css';
import '../../css/p/pnd38fbtm.css';
import '../../css/k/kthwx6xzj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n9_-bvkuy"/><path class="kan30vhww"/><path class="qn0qh2cwy"/><path class="ff7uzcb3i"/><path class="c4pnnpilr"/><path class="bs844dz6p"/><path class="iac9yvsqy"/><path class="pnd38fbtm"/><path class="kthwx6xzj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-circle-broken"} {...others} />);
}

export default Component;
