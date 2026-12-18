import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z13ah3brv.css';
import '../../css/w/w2p09zbnu.css';
import '../../css/g/gnrcfpb7j.css';
import '../../css/e/e5rrkebzn.css';
import '../../css/e/ejp3bho_h.css';
import '../../css/p/p9iggabjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="z13ah3brv"/><path class="w2p09zbnu"/><rect class="gnrcfpb7j"/><rect class="e5rrkebzn"/><rect class="ejp3bho_h"/><rect class="p9iggabjl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:crosswalk"} {...others} />);
}

export default Component;
