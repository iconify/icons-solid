import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c5p5-digf.css';
import '../../css/t/t8gj7kb_z.css';
import '../../css/o/o5k61zb6i.css';
import '../../css/m/mrr60qbod.css';
import '../../css/g/gh7x0wb3o.css';
import '../../css/g/g5molz0-g.css';
import '../../css/q/q0o9cac4o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><circle class="c5p5-digf wm-k"/><path class="t8gj7kb_z wm-k"/><path class="o5k61zb6i wm-k"/><circle class="mrr60qbod"/><circle class="gh7x0wb3o"/><circle class="g5molz0-g"/><path class="q0o9cac4o wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:teddy-bear"} {...others} />);
}

export default Component;
