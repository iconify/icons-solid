import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lu0oiccpb.css';
import '../../css/g/g_7acsbha.css';
import '../../css/n/n_dhjnb2g.css';
import '../../css/n/namedcckn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lu0oiccpb"/><circle class="g_7acsbha"/><circle class="n_dhjnb2g"/><circle class="namedcckn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bass-clef"} {...others} />);
}

export default Component;
