import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_r4o_y-v.css';
import '../../css/q/q6pb-z32j.css';
import '../../css/t/t330cabtp.css';
import '../../css/y/yqh890bbn.css';
import '../../css/d/d5woasbxd.css';
import '../../css/r/r-7vfe2by.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q_r4o_y-v"/><path class="q6pb-z32j"/><path class="t330cabtp"/><path class="yqh890bbn"/><path class="d5woasbxd"/><path class="r-7vfe2by"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-add-twotone"} {...others} />);
}

export default Component;
