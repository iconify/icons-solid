import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/b0ar0ubgr.css';
import '../../css/b/bhzswqeuw.css';
import '../../css/r/rmx7gdb5a.css';
import '../../css/n/nooaxjb2r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="b0ar0ubgr"/><path class="bhzswqeuw"/><path class="rmx7gdb5a"/><path class="nooaxjb2r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:user-lock"} {...others} />);
}

export default Component;
