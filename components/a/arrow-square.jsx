import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c1xb1l3-s.css';
import '../../css/o/oe22dlboy.css';
import '../../css/e/evvnd9bxw.css';
import '../../css/o/o_5_63b6a.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c1xb1l3-s"/><path class="oe22dlboy"/><path class="evvnd9bxw"/><path class="o_5_63b6a"/><path class="qkllh3m2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-square"} {...others} />);
}

export default Component;
