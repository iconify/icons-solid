import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/u/uey5mlo9x.css';
import '../../css/y/yu1df4bku.css';
import '../../css/s/skvpddbve.css';
import '../../css/o/o3l-rc6aw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="uey5mlo9x"/><path class="yu1df4bku"/><path class="skvpddbve"/><path class="o3l-rc6aw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wifi-pen-duotone"} {...others} />);
}

export default Component;
