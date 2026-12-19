import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zulq-61iw.css';
import '../../css/k/kq4-6ooav.css';
import '../../css/y/y_cu2yvdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zulq-61iw"/><path class="kq4-6ooav"/><path class="y_cu2yvdp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:musicnote-twotone"} {...others} />);
}

export default Component;
