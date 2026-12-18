import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z45kwnbwj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z45kwnbwj"/><line x1="9.5" x2="9.5" y1="3" y2="21"/><line x1="14.5" x2="14.5" y1="3" y2="21"/><line x1="3" x2="21" y1="9.5" y2="9.5"/><line x1="3" x2="21" y1="14.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rule-of-thirds"} {...others} />);
}

export default Component;
