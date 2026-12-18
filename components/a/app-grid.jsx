import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gav5qgbxp.css';
import '../../css/e/eel6g964r.css';
import '../../css/d/dr956dp5p.css';
import '../../css/y/yt55k0b2a.css';
import '../../css/t/t9ohhkh_x.css';
import '../../css/i/iedpcac2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gav5qgbxp"/><path class="eel6g964r"/><path class="dr956dp5p"/><path class="yt55k0b2a"/><path class="t9ohhkh_x"/><path class="iedpcac2m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:app-grid"} {...others} />);
}

export default Component;
