import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mgyr7ibxh.css';
import '../../css/g/gor8febhn.css';
import '../../css/h/h-kmxoksz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mgyr7ibxh"/><path class="gor8febhn"/><path class="h-kmxoksz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-broken"} {...others} />);
}

export default Component;
