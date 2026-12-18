import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jinjv2aka.css';
import '../../css/o/obj7d1b6l.css';
import '../../css/f/f1u4icb4b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jinjv2aka"/><path class="obj7d1b6l"/><path class="f1u4icb4b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:export-circle"} {...others} />);
}

export default Component;
