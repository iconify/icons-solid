import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y3hv-0atr.css';
import '../../css/a/aiz5hvbik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y3hv-0atr"/><path class="aiz5hvbik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:explicit"} {...others} />);
}

export default Component;
