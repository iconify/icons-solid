import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_i4ygpjk.css';
import '../../css/p/p91jlbcdb.css';
import '../../css/q/qqi1gdbek.css';
import '../../css/r/rmh2yhb8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z_i4ygpjk"/><circle class="p91jlbcdb"/><path class="qqi1gdbek"/><circle class="rmh2yhb8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:clothespin"} {...others} />);
}

export default Component;
