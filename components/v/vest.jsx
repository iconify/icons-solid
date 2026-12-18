import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rcsg1dgiw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rcsg1dgiw"/><line x1="12" x2="12" y1="11.5" y2="19"/><line x1="7.75" x2="9.75" y1="15.25" y2="15.25"/><line x1="14.25" x2="16.25" y1="15.25" y2="15.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vest"} {...others} />);
}

export default Component;
