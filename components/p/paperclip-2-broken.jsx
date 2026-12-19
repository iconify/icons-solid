import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/czmhf-b8a.css';
import '../../css/u/u5agohb0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="czmhf-b8a"/><path class="u5agohb0i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:paperclip-2-broken"} {...others} />);
}

export default Component;
