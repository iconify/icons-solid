import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x44b0o9ee.css';
import '../../css/k/ktxcwbcso.css';
import '../../css/b/b4fi_4bhm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x44b0o9ee"/><path class="ktxcwbcso"/><path class="b4fi_4bhm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forbidden-2-broken"} {...others} />);
}

export default Component;
