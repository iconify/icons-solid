import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ika4zzb5g.css';
import '../../css/s/syi0t-b2k.css';
import '../../css/n/nmgcracbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ika4zzb5g"/><circle class="syi0t-b2k"/><path class="nmgcracbs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pump"} {...others} />);
}

export default Component;
