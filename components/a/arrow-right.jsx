import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fjq6ugujq.css';
import '../../css/h/h3s_qfbzc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fjq6ugujq"/><path class="h3s_qfbzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-right"} {...others} />);
}

export default Component;
