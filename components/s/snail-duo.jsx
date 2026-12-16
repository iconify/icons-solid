import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jn61y7-vf.css';
import '../../css/q/qoqx_nbsv.css';
import '../../css/j/jnzj8wphj.css';
import '../../css/r/rv4mr9bjn.css';
import '../../css/a/avu1xsbjv.css';
import '../../css/v/v7p0ebbqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jn61y7-vf"/><path class="qoqx_nbsv"/><path class="jnzj8wphj wm-a"/><path class="rv4mr9bjn"/><path class="avu1xsbjv"/><path class="v7p0ebbqv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:snail-duo"} {...others} />);
}

export default Component;
