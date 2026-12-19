import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n1kjsdxkh.css';
import '../../css/t/tc684tkvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n1kjsdxkh"/><path class="tc684tkvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:paperclip-broken"} {...others} />);
}

export default Component;
