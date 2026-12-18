import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';
import '../../css/p/pe5j7tbxk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wrfkiabvu"/><path class="pe5j7tbxk"/><line x1="10.5" x2="13.5" y1="13.25" y2="13.25"/><line x1="10.5" x2="13.5" y1="15.75" y2="15.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:folder-documents"} {...others} />);
}

export default Component;
