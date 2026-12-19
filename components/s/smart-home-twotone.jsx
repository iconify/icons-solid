import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l_sq-m28l.css';
import '../../css/d/d0d6oeb0u.css';
import '../../css/s/s_xrrabsf.css';
import '../../css/i/i4p91xdcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l_sq-m28l"/><path class="d0d6oeb0u"/><path class="s_xrrabsf"/><path class="i4p91xdcw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smart-home-twotone"} {...others} />);
}

export default Component;
