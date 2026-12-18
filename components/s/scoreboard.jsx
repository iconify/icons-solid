import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ucwvwabkd.css';
import '../../css/d/d3719bcpj.css';
import '../../css/q/q497v9v9o.css';
import '../../css/q/q2lubjjmj.css';
import '../../css/f/fzat2fbrb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ucwvwabkd"/><path class="d3719bcpj"/><rect class="q497v9v9o"/><circle class="q2lubjjmj"/><circle class="fzat2fbrb"/><line x1="7.5" x2="7.5" y1="17.5" y2="21"/><line x1="16.5" x2="16.5" y1="17.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scoreboard"} {...others} />);
}

export default Component;
