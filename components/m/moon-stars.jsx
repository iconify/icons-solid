import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mzsz4_pty.css';
import '../../css/p/pvs352big.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mzsz4_pty"/><path class="pvs352big"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:moon-stars"} {...others} />);
}

export default Component;
