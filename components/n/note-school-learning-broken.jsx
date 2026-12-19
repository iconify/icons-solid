import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mpm2foxat.css';
import '../../css/m/mkt34odrg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mpm2foxat"/><path class="mkt34odrg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-school-learning-broken"} {...others} />);
}

export default Component;
