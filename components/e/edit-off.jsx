import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z7t8nrvzj.css';
import '../../css/m/m6h0wpwrk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z7t8nrvzj"/><line x1="5" x2="8" y1="15.5" y2="18.5"/><line x1="14.75" x2="17.75" y1="5.75" y2="8.75"/><path class="m6h0wpwrk"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:edit-off"} {...others} />);
}

export default Component;
