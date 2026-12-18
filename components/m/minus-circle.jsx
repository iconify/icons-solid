import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tokx6ighc.css';
import '../../css/p/pm1ax2bjn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tokx6ighc"/><path class="pm1ax2bjn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:minus-circle"} {...others} />);
}

export default Component;
