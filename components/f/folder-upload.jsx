import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w82pd-bom.css';
import '../../css/u/uiaxlwv3n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w82pd-bom"/><path class="uiaxlwv3n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:folder-upload"} {...others} />);
}

export default Component;
