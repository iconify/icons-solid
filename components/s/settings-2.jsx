import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iuenogdrb.css';
import '../../css/t/tv2f2ub6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iuenogdrb"/><path class="tv2f2ub6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:settings-2"} {...others} />);
}

export default Component;
