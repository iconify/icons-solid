import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oxjkp6bkd.css';
import '../../css/h/hppt4fv2x.css';
import '../../css/w/wswhi9g4d.css';
import '../../css/z/zotpx2b4l.css';
import '../../css/n/nivvnwb2z.css';
import '../../css/d/dewvhib-s.css';
import '../../css/c/ci3nly49g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="oxjkp6bkd wm-k"/><path class="hppt4fv2x wm-k"/><path class="wm-k wswhi9g4d"/><path class="wm-k zotpx2b4l"/><path class="nivvnwb2z wm-shine"/><path class="dewvhib-s wm-k"/><path class="ci3nly49g wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:flask-round"} {...others} />);
}

export default Component;
