import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w5ap0ob3x.css';
import '../../css/l/lil8b2mzo.css';
import '../../css/g/g61emccqb.css';
import '../../css/i/i_k2bdccx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w5ap0ob3x"/><path class="lil8b2mzo"/><path class="g61emccqb"/><path class="i_k2bdccx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-hashtag-broken"} {...others} />);
}

export default Component;
