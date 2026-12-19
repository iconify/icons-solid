import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qg8kjydln.css';
import '../../css/u/uye8u7vum.css';
import '../../css/b/bcs3a2bhu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qg8kjydln"/><path class="uye8u7vum"/><path class="bcs3a2bhu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:key-broken"} {...others} />);
}

export default Component;
