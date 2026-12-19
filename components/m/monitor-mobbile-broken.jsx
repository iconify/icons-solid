import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ix34f4grv.css';
import '../../css/g/g6gybtuuz.css';
import '../../css/d/dwygg9bjh.css';
import '../../css/i/i-v2t7byy.css';
import '../../css/u/uqs6z4bda.css';
import '../../css/v/v5-zkrb4z.css';
import '../../css/x/xrvga6u7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ix34f4grv"/><path class="g6gybtuuz"/><path class="dwygg9bjh"/><path class="i-v2t7byy"/><path class="uqs6z4bda"/><path class="v5-zkrb4z"/><path class="xrvga6u7n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:monitor-mobbile-broken"} {...others} />);
}

export default Component;
