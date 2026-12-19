import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z3wscybcc.css';
import '../../css/g/gh-ljzbag.css';
import '../../css/o/oepdebn4v.css';
import '../../css/c/ccv5qo1au.css';
import '../../css/k/kwtog-bfi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z3wscybcc"/><path class="gh-ljzbag"/><path class="oepdebn4v"/><path class="ccv5qo1au"/><path class="kwtog-bfi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:routing-2-outline"} {...others} />);
}

export default Component;
