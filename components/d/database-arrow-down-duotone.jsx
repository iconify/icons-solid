import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/a/a7q6c4kdg.css';
import '../../css/z/z6lc7cbhb.css';
import '../../css/x/x4-601ztt.css';
import '../../css/v/vfgqgnuia.css';
import '../../css/i/ijrtv7bgq.css';
import '../../css/a/apiw5qbyf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="a7q6c4kdg"/><path class="z6lc7cbhb"/><path class="x4-601ztt"/><path class="vfgqgnuia"/><path class="ijrtv7bgq"/><path class="apiw5qbyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:database-arrow-down-duotone"} {...others} />);
}

export default Component;
