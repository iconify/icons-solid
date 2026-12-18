import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ycj_s5kva.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ycj_s5kva"/><line x1="12" x2="12" y1="4.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:transformer"} {...others} />);
}

export default Component;
