import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pr52f_b5y.css';
import '../../css/m/mq22y7b2y.css';
import '../../css/z/zhisadloh.css';
import '../../css/t/twp1s7nwg.css';
import '../../css/j/jl0hhqbwi.css';
import '../../css/a/aw5lmhdjt.css';
import '../../css/j/jsugmn51p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="pr52f_b5y"><path class="mq22y7b2y"/><path class="zhisadloh"/><path class="twp1s7nwg"/><path class="jl0hhqbwi"/><path class="aw5lmhdjt"/><path class="jsugmn51p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-square-search"} {...others} />);
}

export default Component;
