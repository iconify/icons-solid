import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2400uhqp.css';
import '../../css/j/j35ltfa3b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f2400uhqp"/><path class="j35ltfa3b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:previous"} {...others} />);
}

export default Component;
