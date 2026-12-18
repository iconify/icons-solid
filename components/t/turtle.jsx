import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zzbkn3b3r.css';
import '../../css/w/w-rip4ezp.css';
import '../../css/g/glno5y8bn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zzbkn3b3r"/><circle class="w-rip4ezp"/><path class="glno5y8bn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:turtle"} {...others} />);
}

export default Component;
