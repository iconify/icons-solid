import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ro_2__bng.css';
import '../../css/c/cmg42h2qh.css';
import '../../css/f/fneegacss.css';
import '../../css/e/eq3ogkndm.css';
import '../../css/j/j4a6qy6fo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ro_2__bng"/><path class="cmg42h2qh"/><path class="fneegacss"/><path class="eq3ogkndm"/><path class="j4a6qy6fo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:python-twotone"} {...others} />);
}

export default Component;
