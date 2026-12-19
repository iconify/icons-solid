import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tj_5j0b4y.css';
import '../../css/v/vvpn8wb1p.css';
import '../../css/v/vwmvqcc-e.css';
import '../../css/o/o90qhcbbt.css';
import '../../css/n/nh7d71qzf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tj_5j0b4y"/><path class="vvpn8wb1p"/><path class="vwmvqcc-e"/><path class="o90qhcbbt"/><path class="nh7d71qzf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:magicpen"} {...others} />);
}

export default Component;
