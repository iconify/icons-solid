import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pomwwtn_m.css';
import '../../css/o/o5_foc7yw.css';
import '../../css/e/eoxq9_bjx.css';
import '../../css/n/nu1z-eq0f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pomwwtn_m"/><path class="o5_foc7yw"/><path class="eoxq9_bjx"/><path class="nu1z-eq0f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:memory-stick"} {...others} />);
}

export default Component;
