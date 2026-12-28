import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oln_hsbub.css';
import '../../css/c/cz5v8xb7m.css';
import '../../css/d/dvhuwqk0u.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="oln_hsbub"/><path class="cz5v8xb7m"/><path class="dvhuwqk0u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gb-sct-4x3"} {...others} />);
}

export default Component;
