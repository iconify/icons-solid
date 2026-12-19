import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x3a48i_lb.css';
import '../../css/o/oprq-4bhq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x3a48i_lb"/><path class="oprq-4bhq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:graph-twotone"} {...others} />);
}

export default Component;
