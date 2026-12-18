import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/adm5quhcn.css';
import '../../css/x/xmncanb-m.css';
import '../../css/c/c_qic1b0e.css';
import '../../css/k/khuueqoit.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="adm5quhcn"/><path class="xmncanb-m"/><path class="c_qic1b0e"/><path class="khuueqoit"/><path class="rytnqh4-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cube-ai"} {...others} />);
}

export default Component;
