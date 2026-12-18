import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbgcwqb6e.css';
import '../../css/b/bi7mdqb8a.css';
import '../../css/t/tkzm_abvq.css';
import '../../css/t/to23gco_r.css';
import '../../css/n/nja6m3bms.css';
import '../../css/t/tnquwxbkm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vbgcwqb6e"/><path class="bi7mdqb8a"/><path class="tkzm_abvq"/><path class="to23gco_r"/><path class="nja6m3bms"/><path class="tnquwxbkm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-rain"} {...others} />);
}

export default Component;
