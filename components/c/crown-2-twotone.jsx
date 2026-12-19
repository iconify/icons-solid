import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ktvh_3iqv.css';
import '../../css/m/m5ltzwp1j.css';
import '../../css/y/yog1aeq-u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ktvh_3iqv"/><path class="m5ltzwp1j"/><path class="yog1aeq-u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:crown-2-twotone"} {...others} />);
}

export default Component;
