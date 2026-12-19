import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4skuyb2d.css';
import '../../css/g/gq1jjnbrf.css';
import '../../css/b/b32-7gc-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t4skuyb2d"/><path class="gq1jjnbrf"/><path class="b32-7gc-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:award"} {...others} />);
}

export default Component;
