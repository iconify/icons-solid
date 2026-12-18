import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a7wn-pyfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a7wn-pyfu"/><line x1="4" x2="14.75" y1="20.25" y2="20.25"/><line x1="4" x2="4" y1="19" y2="21.5"/><line x1="14.75" x2="14.75" y1="19" y2="21.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:floor-area"} {...others} />);
}

export default Component;
