import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/bsyv5nuje.css';
import '../../css/u/u_y2ysblp.css';
import '../../css/i/iwiaxmbhr.css';
import '../../css/j/jl_rnwb5m.css';
import '../../css/o/o6j05xjgv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="bsyv5nuje wm-shadow"/><path class="u_y2ysblp wm-shadow"/><path class="iwiaxmbhr"/><path class="jl_rnwb5m"/><path class="o6j05xjgv wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-alien"} {...others} />);
}

export default Component;
