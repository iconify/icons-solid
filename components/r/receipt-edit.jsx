import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vsa-qmwju.css';
import '../../css/t/t-007b-3c.css';
import '../../css/n/nuft6k_mb.css';
import '../../css/h/ht91k4b9z.css';
import '../../css/p/pwrws--sl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vsa-qmwju"/><path class="t-007b-3c"/><path class="nuft6k_mb"/><path class="ht91k4b9z"/><path class="pwrws--sl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-edit"} {...others} />);
}

export default Component;
