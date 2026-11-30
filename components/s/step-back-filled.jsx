import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tprycrzwd.css';
import '../../css/x/xv-lyl1mf.css';
import '../../css/t/td-w4-bli.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tprycrzwd"/><path class="xv-lyl1mf"/><path class="td-w4-bli"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:step-back-filled"} {...others} />);
}

export default Component;
