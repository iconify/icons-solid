import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pncvvz4ai.css';
import '../../css/n/n-0dkubaj.css';
import '../../css/l/lwgug_p6c.css';
import '../../css/h/h8v_08b3t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pncvvz4ai"/><rect class="n-0dkubaj"/><path class="lwgug_p6c"/><line x1="12" x2="12" y1="14.69" y2="21"/><circle class="h8v_08b3t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hazmat-suit"} {...others} />);
}

export default Component;
