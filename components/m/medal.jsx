import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s_ugj8b6g.css';
import '../../css/t/t6nmedcbw.css';
import '../../css/z/zo5c8878p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s_ugj8b6g"/><circle class="t6nmedcbw"/><path class="zo5c8878p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:medal"} {...others} />);
}

export default Component;
