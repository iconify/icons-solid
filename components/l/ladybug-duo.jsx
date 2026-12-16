import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n_c91acne.css';
import '../../css/d/d81hddcco.css';
import '../../css/d/d3mku6a7l.css';
import '../../css/x/x5s3xb9ga.css';
import '../../css/h/hiyrd6cfj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n_c91acne"/><path class="d81hddcco wm-a"/><path class="d3mku6a7l wm-a"/><path class="x5s3xb9ga"/><path class="hiyrd6cfj wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ladybug-duo"} {...others} />);
}

export default Component;
