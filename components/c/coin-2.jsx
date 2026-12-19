import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vz8ivl9bq.css';
import '../../css/d/dus_6_b1z.css';
import '../../css/z/zozbvbyun.css';
import '../../css/h/hf8sabc6u.css';
import '../../css/v/vx36rhbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vz8ivl9bq"/><path class="dus_6_b1z"/><path class="zozbvbyun"/><path class="hf8sabc6u"/><path class="vx36rhbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coin-2"} {...others} />);
}

export default Component;
