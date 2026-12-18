import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9jyq0bmf.css';
import '../../css/j/jk46vhohq.css';
import '../../css/h/htj_-n_qh.css';
import '../../css/w/w1ugcsixz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="z9jyq0bmf"/><line x1="7" x2="7" y1="6.75" y2="10"/><path class="jk46vhohq"/><circle class="htj_-n_qh"/><line x1="17" x2="17" y1="6.75" y2="10"/><path class="w1ugcsixz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:earrings"} {...others} />);
}

export default Component;
