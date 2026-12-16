import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nfou29bwd.css';
import '../../css/d/d6svngirt.css';
import '../../css/q/qsgwepb0l.css';
import '../../css/q/qe8ypv-ph.css';
import '../../css/u/u2h2edc4w.css';
import '../../css/e/edjmiumik.css';
import '../../css/q/qf-nb09dt.css';
import '../../css/u/u7dmexbcd.css';
import '../../css/f/fd1okeibf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nfou29bwd wm-a"/><path class="d6svngirt"/><path class="qsgwepb0l"/><path class="qe8ypv-ph wm-a"/><path class="u2h2edc4w"/><circle class="edjmiumik wm-deco"/><circle class="qf-nb09dt wm-deco"/><circle class="u7dmexbcd wm-deco"/><circle class="fd1okeibf wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:toran-duo"} {...others} />);
}

export default Component;
