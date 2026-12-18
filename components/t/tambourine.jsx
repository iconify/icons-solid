import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c-5kljtjr.css';
import '../../css/c/c9lsv7b7p.css';
import '../../css/b/bf-rfj44v.css';
import '../../css/v/vpf7fo44g.css';
import '../../css/q/qtlrvs3tm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c-5kljtjr"/><path class="c9lsv7b7p"/><circle class="bf-rfj44v"/><circle class="vpf7fo44g"/><circle class="qtlrvs3tm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tambourine"} {...others} />);
}

export default Component;
