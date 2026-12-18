import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xftrecc6u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xftrecc6u"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="3" x2="21" y1="14.75" y2="14.75"/><line x1="9.5" x2="9.5" y1="9" y2="20.5"/><line x1="15.25" x2="15.25" y1="9" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table"} {...others} />);
}

export default Component;
