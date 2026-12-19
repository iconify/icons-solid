import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl55fwhra.css';
import '../../css/e/evi-u0mjb.css';
import '../../css/t/tcqwhub9u.css';
import '../../css/e/efe4r7myc.css';
import '../../css/j/j2yjfnjgd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xl55fwhra"/><path class="evi-u0mjb"/><path class="tcqwhub9u"/><path class="efe4r7myc"/><path class="j2yjfnjgd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airdrop-broken"} {...others} />);
}

export default Component;
