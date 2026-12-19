import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a_3o88bxn.css';
import '../../css/j/jl2tn1bar.css';
import '../../css/f/f4a29yt8z.css';
import '../../css/f/fvhk4b86k.css';
import '../../css/z/zef1b5xha.css';
import '../../css/c/c6tb0ghmn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="a_3o88bxn"/><path class="jl2tn1bar"/><path class="f4a29yt8z"/><path class="fvhk4b86k"/><path class="zef1b5xha"/><path class="c6tb0ghmn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-4-twotone"} {...others} />);
}

export default Component;
