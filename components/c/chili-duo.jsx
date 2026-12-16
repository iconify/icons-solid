import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gjfp-kbxd.css';
import '../../css/f/fgy8c7p-k.css';
import '../../css/f/fz5-occ6b.css';
import '../../css/t/tp7t1acre.css';
import '../../css/m/musrxybyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gjfp-kbxd wm-k"/><path class="fgy8c7p-k wm-k"/><path class="fz5-occ6b wm-a"/><path class="tp7t1acre wm-a"/><path class="musrxybyj wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:chili-duo"} {...others} />);
}

export default Component;
