import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aehrlhbbr.css';
import '../../css/g/g0k5_ba-r.css';
import '../../css/w/wrevn6b6g.css';
import '../../css/o/oci_ykbyh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="aehrlhbbr"/><path class="aehrlhbbr"/><path class="g0k5_ba-r"/><path class="wrevn6b6g"/><path class="oci_ykbyh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:speaker-duotone"} {...others} />);
}

export default Component;
