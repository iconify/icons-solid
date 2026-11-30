import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eozz8yb6f.css';
import '../../css/w/wy_vpedxn.css';
import '../../css/h/hqcq5bs0f.css';
import '../../css/b/b7z8fkbmd.css';
import '../../css/l/lekxapbal.css';
import '../../css/f/f1u4vcbye.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="eozz8yb6f"/><path class="wy_vpedxn"/><path class="hqcq5bs0f"/><path class="b7z8fkbmd"/><path class="lekxapbal"/><path class="f1u4vcbye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:calendar-range"} {...others} />);
}

export default Component;
