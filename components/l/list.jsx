import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qq4hvwbjj.css';
import '../../css/i/ifklzpgnv.css';
import '../../css/m/mb287_5md.css';
import '../../css/j/jjmdwv_7w.css';
import '../../css/l/ldxs-ebdf.css';
import '../../css/h/h60u1o8pt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qq4hvwbjj"/><path class="ifklzpgnv"/><path class="mb287_5md"/><path class="jjmdwv_7w"/><path class="ldxs-ebdf"/><path class="h60u1o8pt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list"} {...others} />);
}

export default Component;
