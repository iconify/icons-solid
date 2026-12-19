import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z3852lwdh.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/c/c87b6v4lh.css';
import '../../css/s/s4a8gjb6z.css';
import '../../css/j/j8eh1tb9j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z3852lwdh"/><path class="y8koknbkr"/><path class="is8r5ibtx"/><path class="c87b6v4lh"/><path class="s4a8gjb6z"/><path class="j8eh1tb9j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-edit-outline"} {...others} />);
}

export default Component;
