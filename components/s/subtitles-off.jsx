import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kln-ydb6d.css';
import '../../css/k/kfclbxb7v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kln-ydb6d"/><line x1="6" x2="8" y1="12" y2="12"/><path class="kfclbxb7v"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:subtitles-off"} {...others} />);
}

export default Component;
