import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pr52f_b5y.css';
import '../../css/m/mq22y7b2y.css';
import '../../css/z/zhisadloh.css';
import '../../css/t/twp1s7nwg.css';
import '../../css/d/djzt41beo.css';
import '../../css/j/jl0hhqbwi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="pr52f_b5y"><path class="mq22y7b2y"/><path class="zhisadloh"/><path class="twp1s7nwg"/><path class="djzt41beo"/><path class="jl0hhqbwi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-square-new"} {...others} />);
}

export default Component;
