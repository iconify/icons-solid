import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/krw7zp19h.css';
import '../../css/x/x44b0o9ee.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="krw7zp19h"/><path class="x44b0o9ee"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forbidden-broken"} {...others} />);
}

export default Component;
