import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mfhh1yp7i.css';
import '../../css/x/xor8l5kob.css';
import '../../css/p/pkyn_64bw.css';
import '../../css/o/oif_32k1x.css';
import '../../css/t/t8edpw4gd.css';
import '../../css/u/ur5623oxi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mfhh1yp7i"/><path class="xor8l5kob"/><path class="pkyn_64bw"/><path class="oif_32k1x"/><path class="t8edpw4gd"/><path class="ur5623oxi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:file-audio"} {...others} />);
}

export default Component;
