import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xa1op-4mn.css';
import '../../css/z/zzaz8lbof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xa1op-4mn"/><path class="zzaz8lbof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-broken"} {...others} />);
}

export default Component;
