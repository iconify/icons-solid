import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kq24cbcdv.css';
import '../../css/d/d4jw7pbqm.css';
import '../../css/d/d4pkxbvmj.css';
import '../../css/f/fa2fa2nxv.css';
import '../../css/z/z-s4pu6yz.css';
import '../../css/a/adji7pbdk.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kq24cbcdv"/><path class="d4jw7pbqm"/><path class="d4pkxbvmj"/><path class="fa2fa2nxv"/><path class="z-s4pu6yz"/><path class="adji7pbdk"/><path class="rytnqh4-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:voice-square-ai"} {...others} />);
}

export default Component;
