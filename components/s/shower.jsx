import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/ses6t_kux.css';
import '../../css/d/dej2v_bvv.css';
import '../../css/m/mtsvnybvs.css';
import '../../css/e/e0f6xccsq.css';
import '../../css/r/rv1d9jvew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ses6t_kux"/><path class="dej2v_bvv"/><path class="mtsvnybvs"/><path class="e0f6xccsq"/><path class="rv1d9jvew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shower"} {...others} />);
}

export default Component;
