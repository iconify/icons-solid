import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x3r3exl6j.css';
import '../../css/x/x36svw8lp.css';
import '../../css/z/zht3w1lmd.css';

const viewBox = {"width":24.5,"height":22};
const content = `<g class="x3r3exl6j"><path class="x36svw8lp"/><path class="zht3w1lmd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:appwrite"} {...others} />);
}

export default Component;
