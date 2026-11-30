import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nfwqegwfx.css';
import '../../css/n/n93m7zbum.css';
import '../../css/s/s5d48-_nx.css';
import '../../css/a/a6th_rbjw.css';
import '../../css/n/notmamn6t.css';
import '../../css/v/vgwnqmbvb.css';
import '../../css/j/jfr8oub-h.css';
import '../../css/y/y3m__234k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nfwqegwfx"/><path class="n93m7zbum"/><path class="s5d48-_nx"/><path class="a6th_rbjw"/><path class="notmamn6t"/><path class="vgwnqmbvb"/><path class="jfr8oub-h"/><path class="y3m__234k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:stroke-line-join-round-duotone"} {...others} />);
}

export default Component;
