import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgqs5wnyg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qgqs5wnyg"/><line x1="11.896" x2="16.139" y1="7.861" y2="12.104"/><line x1="7.3" x2="11.543" y1="12.457" y2="16.7"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:crayon"} {...others} />);
}

export default Component;
