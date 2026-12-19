import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkxc36zyl.css';
import '../../css/y/y9manv-tk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path pathLength="100" class="bkxc36zyl"/><path class="y9manv-tk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mountain-broken"} {...others} />);
}

export default Component;
