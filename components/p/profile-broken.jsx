import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pox8rhbgq.css';
import '../../css/u/uzo23dagg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pox8rhbgq"/><path class="uzo23dagg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-broken"} {...others} />);
}

export default Component;
