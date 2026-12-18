import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5-bmub3i.css';
import '../../css/u/uvake0ckm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b5-bmub3i"/><line x1="12" x2="12" y1="5.75" y2="9"/><line x1="10.5" x2="7" y1="9" y2="14.5"/><line x1="13.5" x2="17" y1="9" y2="14.5"/><path class="uvake0ckm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bolt-cutter"} {...others} />);
}

export default Component;
