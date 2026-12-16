import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/sy0xqyb4q.css';
import '../../css/b/b3_bny_fv.css';
import '../../css/q/qaxmf21no.css';
import '../../css/h/hfzpdnn4m.css';
import '../../css/t/tzp9s7gjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="sy0xqyb4q wm-shadow"/><path class="b3_bny_fv wm-shadow"/><path class="qaxmf21no"/><path class="hfzpdnn4m"/><path class="tzp9s7gjk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:egg-fried"} {...others} />);
}

export default Component;
