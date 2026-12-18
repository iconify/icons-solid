import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/to6na-m5z.css';
import '../../css/r/r0mea0bbc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="to6na-m5z"/><line x1="5.75" x2="5.75" y1="12.5" y2="17"/><line x1="9.75" x2="9.75" y1="12.5" y2="17"/><path class="r0mea0bbc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bank-plus"} {...others} />);
}

export default Component;
