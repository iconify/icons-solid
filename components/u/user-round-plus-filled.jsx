import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mzz3evtiz.css';
import '../../css/o/ogze2h14d.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/t/tqjv66bis.css';
import '../../css/z/z6lc7cbhb.css';
import '../../css/a/agx56bc7q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mzz3evtiz"/><path class="ogze2h14d"/><path class="jftc9fpkx"/><path class="tqjv66bis"/><path class="z6lc7cbhb"/><path class="agx56bc7q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-round-plus-filled"} {...others} />);
}

export default Component;
