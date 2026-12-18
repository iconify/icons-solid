import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sermhec4d.css';
import '../../css/s/snigzclky.css';
import '../../css/n/ng7k4cb1d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sermhec4d"/><path class="snigzclky"/><path class="ng7k4cb1d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-bar-right"} {...others} />);
}

export default Component;
