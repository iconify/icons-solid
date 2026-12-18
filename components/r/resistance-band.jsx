import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o9c_dra9w.css';
import '../../css/k/kzlhtmbrv.css';
import '../../css/g/g8bz68bzl.css';
import '../../css/x/xudvfsb2p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o9c_dra9w"/><rect class="kzlhtmbrv"/><rect class="g8bz68bzl"/><path class="xudvfsb2p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:resistance-band"} {...others} />);
}

export default Component;
