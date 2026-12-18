import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xftrecc6u.css';
import '../../css/z/zw7nylbfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xftrecc6u"/><line x1="9.5" x2="9.5" y1="3.5" y2="20.5"/><line x1="3" x2="9.5" y1="9.25" y2="9.25"/><line x1="3" x2="9.5" y1="14.75" y2="14.75"/><line x1="12.25" x2="18.25" y1="12" y2="12"/><path class="zw7nylbfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table-freeze-column"} {...others} />);
}

export default Component;
