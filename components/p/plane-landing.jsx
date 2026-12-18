import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o7f9pccqp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o7f9pccqp"/><line x1="3" x2="21" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:plane-landing"} {...others} />);
}

export default Component;
