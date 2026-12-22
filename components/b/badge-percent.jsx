import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ycc6adqyh.css';
import '../../css/s/siuuzia-n.css';
import '../../css/j/jzmp5df2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ycc6adqyh"/><path class="siuuzia-n"/><path class="jzmp5df2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:badge-percent"} {...others} />);
}

export default Component;
