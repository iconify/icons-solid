import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i-ovag4fh.css';
import '../../css/u/ubgnv6zjs.css';
import '../../css/c/cc-ix0k9t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="i-ovag4fh"/><path class="ubgnv6zjs"/><path class="i-ovag4fh"/><path class="cc-ix0k9t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clover-duotone"} {...others} />);
}

export default Component;
