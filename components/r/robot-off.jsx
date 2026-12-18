import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n66ohrixg.css';
import '../../css/c/cx-_gs83r.css';
import '../../css/z/zle7wbbtr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n66ohrixg"/><line x1="12" x2="12" y1="7.5" y2="5"/><circle class="cx-_gs83r"/><path class="zle7wbbtr"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:robot-off"} {...others} />);
}

export default Component;
