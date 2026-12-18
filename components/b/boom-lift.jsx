import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-wub6bcc.css';
import '../../css/d/dx89usuwx.css';
import '../../css/o/oc1tp6b_y.css';
import '../../css/l/lr5qpv-fy.css';
import '../../css/z/zi9cc4ymk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w-wub6bcc"/><circle class="dx89usuwx"/><circle class="oc1tp6b_y"/><path class="lr5qpv-fy"/><circle class="zi9cc4ymk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:boom-lift"} {...others} />);
}

export default Component;
