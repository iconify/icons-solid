import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f__nic5ty.css';
import '../../css/b/b4455mb5o.css';
import '../../css/a/aqm07gbzy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f__nic5ty"/><path class="b4455mb5o"/><path class="aqm07gbzy"/><path class="f__nic5ty"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:add-broken"} {...others} />);
}

export default Component;
