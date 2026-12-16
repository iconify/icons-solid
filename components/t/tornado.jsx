import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/so8qnnbao.css';
import '../../css/n/nzjq1uuzz.css';
import '../../css/y/y_mg_mb-p.css';
import '../../css/f/fogusrb1v.css';
import '../../css/w/wtk8rbi_k.css';
import '../../css/k/k8y1q8bwr.css';
import '../../css/k/k34nllbqg.css';
import '../../css/b/bimpxkjub.css';
import '../../css/h/hln4prylw.css';
import '../../css/x/x2okphbxg.css';
import '../../css/g/g7zr0hfrx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="so8qnnbao wm-shadow"/><path class="nzjq1uuzz wm-k"/><path class="wm-k y_mg_mb-p"/><path class="fogusrb1v wm-k"/><path class="wm-k wtk8rbi_k"/><path class="k8y1q8bwr wm-k"/><path class="k34nllbqg wm-a"/><path class="bimpxkjub wm-a"/><path class="hln4prylw wm-a"/><path class="wm-a x2okphbxg"/><path class="g7zr0hfrx wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-gothic:tornado"} {...others} />);
}

export default Component;
