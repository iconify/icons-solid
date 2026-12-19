import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gqbcqm8fz.css';
import '../../css/y/yncqu9bvj.css';
import '../../css/k/kwtog-bfi.css';
import '../../css/g/gh-ljzbag.css';
import '../../css/z/z3wscybcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gqbcqm8fz"/><path class="yncqu9bvj"/><path class="kwtog-bfi"/><path class="gh-ljzbag"/><path class="z3wscybcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:routing-2-bulk"} {...others} />);
}

export default Component;
