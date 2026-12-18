import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kqrj7bbnx.css';
import '../../css/z/zk45cjeyy.css';
import '../../css/a/aow61j6iy.css';
import '../../css/j/jfeaqulnc.css';
import '../../css/d/d17q_3b5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="kqrj7bbnx"/><path class="zk45cjeyy"/><path class="aow61j6iy"/><path class="jfeaqulnc"/><path class="d17q_3b5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:gift-2"} {...others} />);
}

export default Component;
