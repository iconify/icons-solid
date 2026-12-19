import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5b1pvzzl.css';
import '../../css/c/cxy4f1bbb.css';
import '../../css/x/xa7dyxfjg.css';
import '../../css/g/gesvnwbjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m5b1pvzzl"/><path class="cxy4f1bbb"/><path class="xa7dyxfjg"/><path class="gesvnwbjk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-3-twotone"} {...others} />);
}

export default Component;
