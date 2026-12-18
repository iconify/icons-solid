import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e6bi-eb6z.css';
import '../../css/l/lywhrp4mm.css';
import '../../css/s/sdfjzjc5l.css';
import '../../css/z/z2-944b9i.css';
import '../../css/f/fm_jev5qw.css';
import '../../css/r/r22fadzjb.css';
import '../../css/k/kdhy_vbgu.css';
import '../../css/a/aslcv9brj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e6bi-eb6z"/><path class="lywhrp4mm"/><path class="sdfjzjc5l"/><path class="z2-944b9i"/><path class="fm_jev5qw"/><path class="r22fadzjb"/><path class="kdhy_vbgu"/><path class="aslcv9brj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendar"} {...others} />);
}

export default Component;
