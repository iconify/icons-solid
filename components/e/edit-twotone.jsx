import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wl_38cf-r.css';
import '../../css/r/ry3iv-6lf.css';
import '../../css/u/u4hebrb6g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wl_38cf-r"/><path class="ry3iv-6lf"/><path class="u4hebrb6g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-twotone"} {...others} />);
}

export default Component;
