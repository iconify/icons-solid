import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/u93uwvb8u.css';
import '../../css/a/a9s5n6zjd.css';
import '../../css/m/mr20bvdof.css';
import '../../css/j/j_w21b0bd.css';
import '../../css/h/h9t4v0bvx.css';
import '../../css/b/bog1lluit.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="u93uwvb8u wm-shadow"/><path class="a9s5n6zjd wm-shadow"/><path class="mr20bvdof"/><path class="j_w21b0bd"/><path class="h9t4v0bvx"/><path class="bog1lluit"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:puja-thali"} {...others} />);
}

export default Component;
