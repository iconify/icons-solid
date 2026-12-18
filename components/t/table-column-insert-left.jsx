import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ce3zcum1g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ce3zcum1g"/><line x1="15.75" x2="15.75" y1="3.5" y2="20.5"/><line x1="10.5" x2="21" y1="9.25" y2="9.25"/><line x1="10.5" x2="21" y1="14.75" y2="14.75"/><line x1="5.5" x2="5.5" y1="9.5" y2="14.5"/><line x1="3" x2="8" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table-column-insert-left"} {...others} />);
}

export default Component;
