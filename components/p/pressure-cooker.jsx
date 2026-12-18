import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yfmbccbwc.css';
import '../../css/g/g7gtshbnp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yfmbccbwc"/><line x1="2.75" x2="18.25" y1="11.5" y2="11.5"/><path class="g7gtshbnp"/><line x1="17.5" x2="21.25" y1="15" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pressure-cooker"} {...others} />);
}

export default Component;
