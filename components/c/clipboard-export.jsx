import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/d1-63ob8i.css';
import '../../css/r/r1zc4k1lf.css';
import '../../css/v/v40plcb0o.css';
import '../../css/h/hxxtk056v.css';
import '../../css/z/zkkmjm0ev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="d1-63ob8i"/><path class="r1zc4k1lf"/><path class="v40plcb0o"/><path class="hxxtk056v"/><path class="zkkmjm0ev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-export"} {...others} />);
}

export default Component;
