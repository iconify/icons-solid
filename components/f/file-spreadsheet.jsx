import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mfhh1yp7i.css';
import '../../css/x/xor8l5kob.css';
import '../../css/d/dm5wjf8hi.css';
import '../../css/o/o0mew_f0m.css';
import '../../css/t/tvx3_bmeb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mfhh1yp7i"/><path class="xor8l5kob"/><path class="dm5wjf8hi"/><path class="o0mew_f0m"/><path class="tvx3_bmeb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:file-spreadsheet"} {...others} />);
}

export default Component;
