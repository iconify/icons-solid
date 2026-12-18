import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2pqn5bcc.css';
import '../../css/b/bxz0n-bjj.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/v/vge05lbog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f2pqn5bcc"/><path class="bxz0n-bjj"/><path class="s7ohnhblw"/><path class="vge05lbog"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:credit-card"} {...others} />);
}

export default Component;
