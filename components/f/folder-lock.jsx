import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/o7hk32bnm.css';
import '../../css/o/ovbggjswg.css';
import '../../css/y/yib4fjjjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="o7hk32bnm"/><path class="ovbggjswg"/><path class="yib4fjjjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-lock"} {...others} />);
}

export default Component;
