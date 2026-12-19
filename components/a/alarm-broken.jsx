import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yw2wdncae.css';
import '../../css/d/ddjg04xxr.css';
import '../../css/l/lq7a-_8su.css';
import '../../css/w/w6drkeu8u.css';
import '../../css/s/sw6mjab5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yw2wdncae"/><path class="ddjg04xxr"/><path class="lq7a-_8su"/><path class="w6drkeu8u"/><path class="sw6mjab5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:alarm-broken"} {...others} />);
}

export default Component;
