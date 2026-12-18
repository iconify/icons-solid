import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wa3h5k-wf.css';
import '../../css/x/xpjb6qd-e.css';
import '../../css/o/o8zzmrqbx.css';
import '../../css/t/tnz_l6bye.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wa3h5k-wf"/><circle class="xpjb6qd-e"/><path class="o8zzmrqbx"/><circle class="tnz_l6bye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:swords-crossed"} {...others} />);
}

export default Component;
