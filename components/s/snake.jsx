import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/e13ew-wjr.css';
import '../../css/u/u36qq0sqt.css';
import '../../css/y/y97ehbc-a.css';
import '../../css/o/o2bthy80l.css';
import '../../css/x/xvuuhzbxb.css';
import '../../css/r/rn0fw93fk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="e13ew-wjr wm-shadow"/><path class="u36qq0sqt"/><path class="y97ehbc-a"/><path class="o2bthy80l"/><path class="xvuuhzbxb"/><path class="rn0fw93fk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:snake"} {...others} />);
}

export default Component;
