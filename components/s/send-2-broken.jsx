import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yqyfoxgwh.css';
import '../../css/s/s06gzxs0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yqyfoxgwh"/><path class="s06gzxs0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-2-broken"} {...others} />);
}

export default Component;
