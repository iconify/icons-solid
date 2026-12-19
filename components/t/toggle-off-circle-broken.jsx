import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y3rw55b3o.css';
import '../../css/b/bekk79-kh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y3rw55b3o"/><path class="bekk79-kh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:toggle-off-circle-broken"} {...others} />);
}

export default Component;
