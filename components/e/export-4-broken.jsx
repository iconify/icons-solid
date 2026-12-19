import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p8ghtfi5f.css';
import '../../css/s/sgly_2jbe.css';
import '../../css/r/r4ad8lbsk.css';
import '../../css/m/mtotobtmq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p8ghtfi5f"/><path class="sgly_2jbe"/><path class="r4ad8lbsk"/><path class="mtotobtmq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-4-broken"} {...others} />);
}

export default Component;
