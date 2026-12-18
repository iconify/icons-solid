import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xftrecc6u.css';
import '../../css/a/ajpd0e-qh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xftrecc6u"/><line x1="3" x2="21" y1="9.5" y2="9.5"/><line x1="9" x2="9" y1="3.5" y2="9.5"/><line x1="15" x2="15" y1="3.5" y2="9.5"/><line x1="12" x2="12" y1="12" y2="18"/><path class="ajpd0e-qh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table-freeze-row"} {...others} />);
}

export default Component;
