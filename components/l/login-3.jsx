import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gtgd75byf.css';
import '../../css/h/hhirdqpne.css';
import '../../css/j/jljm49bvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gtgd75byf"/><path class="hhirdqpne"/><path class="jljm49bvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:login-3"} {...others} />);
}

export default Component;
