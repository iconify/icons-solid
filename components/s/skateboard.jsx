import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/v/v3y_g8bmj.css';
import '../../css/a/asftmpbfi.css';
import '../../css/i/ioletibae.css';
import '../../css/g/gt91oqb9j.css';
import '../../css/w/w36710bsz.css';
import '../../css/u/umtq96bvh.css';
import '../../css/l/ljtd_hgfm.css';
import '../../css/h/h22hadgcc.css';
import '../../css/x/x2urs1b-r.css';
import '../../css/a/aqep86b8i.css';
import '../../css/e/euytmnb1g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="v3y_g8bmj"/><path class="asftmpbfi wm-a"/><path class="ioletibae"/><path class="gt91oqb9j wm-shine"/><path class="w36710bsz wm-k"/><path class="umtq96bvh wm-k"/><path class="ljtd_hgfm wm-a"/><path class="h22hadgcc wm-a"/><path class="x2urs1b-r"/><path class="aqep86b8i"/><path class="euytmnb1g wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:skateboard"} {...others} />);
}

export default Component;
