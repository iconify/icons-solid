import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/netzyftyo.css';
import '../../css/z/ze_2o-vxp.css';
import '../../css/l/laumppkbd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="netzyftyo"/><path class="ze_2o-vxp"/><path class="laumppkbd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fireplace"} {...others} />);
}

export default Component;
