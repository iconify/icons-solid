import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e1gi2wbri.css';
import '../../css/g/g3dpk-b1r.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e1gi2wbri"/><path class="g3dpk-b1r"/><line x1="16.5" x2="21" y1="12" y2="12"/><circle class="k5cuun4bu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:maze"} {...others} />);
}

export default Component;
