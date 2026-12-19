import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3c5_n-7r.css';
import '../../css/p/p6d4dpb5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k3c5_n-7r"/><path class="p6d4dpb5f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eye-twotone"} {...others} />);
}

export default Component;
