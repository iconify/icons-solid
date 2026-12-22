import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/nxcb7rblt.css';
import '../../css/d/duznpxbbn.css';
import '../../css/f/fiiw7wbkh.css';
import '../../css/t/t7189n4lq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="nxcb7rblt"/><path class="duznpxbbn"/><path class="fiiw7wbkh"/><path class="t7189n4lq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:server-crash"} {...others} />);
}

export default Component;
