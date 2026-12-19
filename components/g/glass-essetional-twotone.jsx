import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gudpocc_g.css';
import '../../css/s/s7v2_-bzu.css';
import '../../css/n/nirxybcwh.css';
import '../../css/l/l4k-0zbce.css';
import '../../css/d/d2ct2m38i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gudpocc_g"/><path class="s7v2_-bzu"/><path class="nirxybcwh"/><path class="l4k-0zbce"/><path class="d2ct2m38i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:glass-essetional-twotone"} {...others} />);
}

export default Component;
