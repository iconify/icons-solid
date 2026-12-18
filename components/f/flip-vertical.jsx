import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sq3rd5bfx.css';
import '../../css/s/s998yybcn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sq3rd5bfx"/><path class="s998yybcn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:flip-vertical"} {...others} />);
}

export default Component;
