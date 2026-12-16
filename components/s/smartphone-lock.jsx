import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wxljbybpb.css';
import '../../css/j/je3xnab4g.css';
import '../../css/b/bfru_h27n.css';
import '../../css/i/iwkgc5m0z.css';
import '../../css/w/wzg2nvgts.css';
import '../../css/o/o167dvyoy.css';
import '../../css/i/ixb2ujb2v.css';
import '../../css/f/fqb349b5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k wxljbybpb"/><path class="je3xnab4g wm-k"/><path class="bfru_h27n wm-k"/><path class="iwkgc5m0z wm-shine"/><path class="wm-a wzg2nvgts"/><path class="o167dvyoy wm-a"/><path class="ixb2ujb2v wm-a"/><path class="fqb349b5h wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:smartphone-lock"} {...others} />);
}

export default Component;
