import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ragf5up-u.css';
import '../../css/z/zw5201bwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="7" x2="7" y1="20" y2="4"/><path class="ragf5up-u"/><line x1="17" x2="17" y1="20" y2="4"/><path class="zw5201bwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-up"} {...others} />);
}

export default Component;
