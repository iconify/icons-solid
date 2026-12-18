import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1_pte0mw.css';
import '../../css/r/r9o_dwbqe.css';
import '../../css/i/irhz7wbcz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u1_pte0mw"/><line x1="9" x2="15" y1="8.5" y2="8.5"/><path class="r9o_dwbqe"/><line x1="15" x2="9" y1="15.5" y2="15.5"/><path class="irhz7wbcz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:refactor"} {...others} />);
}

export default Component;
