import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kw8xtfbfs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kw8xtfbfs"/><line x1="3" x2="21" y1="11" y2="11"/><line x1="12" x2="12" y1="13.75" y2="18.25"/><line x1="9.75" x2="14.25" y1="16" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:medical-bag"} {...others} />);
}

export default Component;
