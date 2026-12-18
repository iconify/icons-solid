import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/y/yirxaabex.css';
import '../../css/q/qm_skibkb.css';
import '../../css/o/ozmcjsi6r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ciskmib3d"/><path class="dxon-mtqm"/><path class="yirxaabex"/><path class="qm_skibkb"/><path class="ozmcjsi6r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:basketball"} {...others} />);
}

export default Component;
