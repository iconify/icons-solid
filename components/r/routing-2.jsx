import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f6_yti_3h.css';
import '../../css/r/r_3v-zbrj.css';
import '../../css/k/k3xz2w_dg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="f6_yti_3h"/><path class="r_3v-zbrj"/><path class="k3xz2w_dg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:routing-2"} {...others} />);
}

export default Component;
