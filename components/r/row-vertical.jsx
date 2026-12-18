import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vkype40tt.css';
import '../../css/h/h8e7d4vcp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vkype40tt"/><path class="h8e7d4vcp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:row-vertical"} {...others} />);
}

export default Component;
