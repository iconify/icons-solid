import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yjl3e3ymu.css';
import '../../css/j/jmro34w7e.css';
import '../../css/f/fsv7g_bbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yjl3e3ymu"/><path class="jmro34w7e"/><path class="fsv7g_bbj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-out-down-left"} {...others} />);
}

export default Component;
