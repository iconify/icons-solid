import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/f/f0dv5lq2s.css';
import '../../css/j/j_2nn1bfh.css';
import '../../css/a/af5fhj5qw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="f0dv5lq2s"/><path class="j_2nn1bfh"/><path class="af5fhj5qw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-right-square-outline"} {...others} />);
}

export default Component;
