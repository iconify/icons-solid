import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z1f0cedai.css';
import '../../css/b/byev4zbnv.css';
import '../../css/h/h1x_09bzj.css';
import '../../css/d/d-r9l4d2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z1f0cedai"/><path class="byev4zbnv"/><path class="h1x_09bzj"/><path class="d-r9l4d2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dribbble-broken"} {...others} />);
}

export default Component;
