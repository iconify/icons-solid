import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rmac9ubez.css';
import '../../css/c/cix0hzb7b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rmac9ubez"/><path class="cix0hzb7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-heart"} {...others} />);
}

export default Component;
