import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qxgb_dxvh.css';
import '../../css/g/gzjvl8xas.css';
import '../../css/n/nvdcf0o7d.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qxgb_dxvh"/><path class="gzjvl8xas"/><path class="nvdcf0o7d"/><path class="rytnqh4-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-ai"} {...others} />);
}

export default Component;
