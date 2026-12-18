import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/huda-392l.css';
import '../../css/e/es92d3_iv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="huda-392l"/><path class="es92d3_iv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:edit-2"} {...others} />);
}

export default Component;
