import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/uyia27h3c.css';
import '../../css/o/ot4ado9mq.css';
import '../../css/t/tjci7cxdm.css';
import '../../css/o/ousjuiw6k.css';
import '../../css/w/wg_u80jwz.css';
import '../../css/m/md07fib_z.css';
import '../../css/o/oj7wu2bzr.css';
import '../../css/j/jte5w9bio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="uyia27h3c"/><path class="ot4ado9mq"/><path class="tjci7cxdm"/><path class="ousjuiw6k"/><path class="wg_u80jwz"/><path class="md07fib_z"/><path class="oj7wu2bzr"/><path class="jte5w9bio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:sun-moon"} {...others} />);
}

export default Component;
