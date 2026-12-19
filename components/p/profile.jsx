import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_t1v2brr.css';
import '../../css/p/plvhddc2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g_t1v2brr"/><path class="plvhddc2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile"} {...others} />);
}

export default Component;
