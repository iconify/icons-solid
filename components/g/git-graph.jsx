import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/bvbsy8bbx.css';
import '../../css/r/rglof9zad.css';
import '../../css/r/rjwmym_0c.css';
import '../../css/d/drj_zgo2j.css';
import '../../css/q/q3wbk8gkt.css';
import '../../css/i/ir1e91bsr.css';
import '../../css/i/izj7i27mx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="bvbsy8bbx wm-shadow"/><path class="rglof9zad wm-shadow"/><path class="rjwmym_0c"/><path class="drj_zgo2j"/><path class="q3wbk8gkt"/><path class="ir1e91bsr"/><path class="izj7i27mx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:git-graph"} {...others} />);
}

export default Component;
