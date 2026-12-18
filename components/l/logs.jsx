import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xftrecc6u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xftrecc6u"/><line x1="6.75" x2="7.5" y1="8.5" y2="8.5"/><line x1="10.5" x2="17.5" y1="8.5" y2="8.5"/><line x1="6.75" x2="7.5" y1="12" y2="12"/><line x1="10.5" x2="15.5" y1="12" y2="12"/><line x1="6.75" x2="7.5" y1="15.5" y2="15.5"/><line x1="10.5" x2="16.5" y1="15.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:logs"} {...others} />);
}

export default Component;
