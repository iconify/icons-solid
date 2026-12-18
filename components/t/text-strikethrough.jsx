import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_ebvvbyc.css';
import '../../css/d/d79a7rn_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q_ebvvbyc"/><path class="d79a7rn_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-strikethrough"} {...others} />);
}

export default Component;
