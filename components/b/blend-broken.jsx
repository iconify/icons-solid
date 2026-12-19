import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9il2vb2i.css';
import '../../css/k/krwgwwbdz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e9il2vb2i"/><path class="krwgwwbdz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blend-broken"} {...others} />);
}

export default Component;
