import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gjytu_k-s.css';
import '../../css/p/py0n0lbhr.css';
import '../../css/g/gb97g28mf.css';
import '../../css/p/pt9my94lq.css';
import '../../css/q/qiect_bzm.css';
import '../../css/x/xe6v-cb6a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gjytu_k-s"/><path class="py0n0lbhr"/><path class="gb97g28mf"/><path class="pt9my94lq"/><path class="qiect_bzm"/><path class="xe6v-cb6a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-add-broken"} {...others} />);
}

export default Component;
