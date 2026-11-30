import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c16f-jb3w.css';
import '../../css/a/aszii2qta.css';
import '../../css/o/oqfv9rb9x.css';
import '../../css/y/yv0l18bcs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c16f-jb3w"/><path class="aszii2qta"/><path class="c16f-jb3w"/><path class="aszii2qta"/><path class="oqfv9rb9x"/><path class="yv0l18bcs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-vertical-space-between-duotone"} {...others} />);
}

export default Component;
