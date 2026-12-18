import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i98w_3kry.css';
import '../../css/y/ypbxosbte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i98w_3kry"/><path class="ypbxosbte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:folder-dollar"} {...others} />);
}

export default Component;
