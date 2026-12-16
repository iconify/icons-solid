import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/d2vf88bqd.css';
import '../../css/s/s2ogvmbgt.css';
import '../../css/q/qr296fb8c.css';
import '../../css/w/wqkkqq_xo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="d2vf88bqd wm-shadow"/><path class="s2ogvmbgt wm-shadow"/><path class="qr296fb8c"/><path class="wqkkqq_xo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:hand-helping"} {...others} />);
}

export default Component;
