import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/b/bxxkd5ujx.css';
import '../../css/g/gj1vlub9u.css';
import '../../css/y/yvzy9sh_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="bxxkd5ujx"/><path class="gj1vlub9u"/><path class="yvzy9sh_m"/><path class="n1xnc4fyw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:earth-duotone"} {...others} />);
}

export default Component;
