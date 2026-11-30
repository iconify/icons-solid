import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nxab-kxlu.css';
import '../../css/s/sh_0abcpm.css';
import '../../css/i/im__e2oek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nxab-kxlu"/><path class="sh_0abcpm"/><path class="im__e2oek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-right-from-line"} {...others} />);
}

export default Component;
