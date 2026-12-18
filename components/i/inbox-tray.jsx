import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xftrecc6u.css';
import '../../css/d/dmmvkybgd.css';
import '../../css/t/t-_ro7xsc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xftrecc6u"/><path class="dmmvkybgd"/><line x1="12" x2="12" y1="6.5" y2="11"/><path class="t-_ro7xsc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:inbox-tray"} {...others} />);
}

export default Component;
