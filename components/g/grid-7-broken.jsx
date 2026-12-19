import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vzs3zzbns.css';
import '../../css/t/t9hobebzt.css';
import '../../css/c/c9wiuybfl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vzs3zzbns"/><path class="t9hobebzt"/><path class="c9wiuybfl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-7-broken"} {...others} />);
}

export default Component;
