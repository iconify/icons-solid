import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p7ygzr2tu.css';
import '../../css/r/rb90lib5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p7ygzr2tu"/><path class="rb90lib5r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:row-vertical-broken"} {...others} />);
}

export default Component;
