import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/moa-qlytm.css';
import '../../css/m/m_4f5qb7u.css';
import '../../css/g/g62696bgb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="moa-qlytm"/><path class="m_4f5qb7u"/><path class="g62696bgb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-horizontal-2"} {...others} />);
}

export default Component;
