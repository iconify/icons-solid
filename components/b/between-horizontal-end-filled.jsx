import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q9afueb7z.css';
import '../../css/s/s1_qek11m.css';
import '../../css/m/mi_gq5spt.css';
import '../../css/l/ly5pc81dw.css';
import '../../css/x/x_0euwbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q9afueb7z"/><path class="s1_qek11m"/><path class="mi_gq5spt"/><path class="ly5pc81dw"/><path class="x_0euwbgq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:between-horizontal-end-filled"} {...others} />);
}

export default Component;
