import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgdxl5dfj.css';
import '../../css/o/o644yu6mk.css';
import '../../css/m/mn4vhub1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hgdxl5dfj"/><path class="o644yu6mk"/><path class="mn4vhub1h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-square-twotone"} {...others} />);
}

export default Component;
