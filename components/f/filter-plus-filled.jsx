import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zoe7ahb-k.css';
import '../../css/w/wopo3qbpi.css';
import '../../css/w/wpxdo-l-u.css';
import '../../css/m/mbiyqdbhw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zoe7ahb-k"/><path class="wopo3qbpi"/><path class="wpxdo-l-u"/><path class="mbiyqdbhw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:filter-plus-filled"} {...others} />);
}

export default Component;
