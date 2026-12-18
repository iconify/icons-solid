import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hlf7colgb.css';
import '../../css/h/hf5203b0z.css';
import '../../css/l/lgbehmb8w.css';
import '../../css/j/jz_q51-av.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hlf7colgb"/><rect class="hf5203b0z"/><circle class="lgbehmb8w"/><path class="jz_q51-av"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pagination"} {...others} />);
}

export default Component;
