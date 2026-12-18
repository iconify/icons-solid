import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/na3_0kbyi.css';
import '../../css/v/viubcwhal.css';
import '../../css/u/urcq6ybwe.css';
import '../../css/p/pzv7wcsrz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="na3_0kbyi"/><rect class="viubcwhal"/><circle class="urcq6ybwe"/><path class="pzv7wcsrz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lanyard"} {...others} />);
}

export default Component;
