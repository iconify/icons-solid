import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qv1e3foyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qv1e3foyp"/><line x1="10.75" x2="13.5" y1="11" y2="11"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-point-left"} {...others} />);
}

export default Component;
