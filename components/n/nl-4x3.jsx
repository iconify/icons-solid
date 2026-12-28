import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xltlnjv6v.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/z/zzkm3r1nw.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="xltlnjv6v"/><path class="dwdj3_b_r"/><path class="zzkm3r1nw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:nl-4x3"} {...others} />);
}

export default Component;
