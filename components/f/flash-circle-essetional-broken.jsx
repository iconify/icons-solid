import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iht8oxxxp.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iht8oxxxp"/><path class="npexi2b6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flash-circle-essetional-broken"} {...others} />);
}

export default Component;
