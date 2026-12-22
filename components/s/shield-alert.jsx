import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gbbt2z88p.css';
import '../../css/r/r55z6sb2f.css';
import '../../css/w/wo3f5uhiw.css';
import '../../css/f/fytds-dzo.css';
import '../../css/n/ngh-00bck.css';
import '../../css/f/ff67ypbnm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="gbbt2z88p"/><path class="r55z6sb2f"/><path class="wo3f5uhiw"/><path class="fytds-dzo"/><path class="ngh-00bck"/><path class="ff67ypbnm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:shield-alert"} {...others} />);
}

export default Component;
