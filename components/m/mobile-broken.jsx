import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ynl-19bec.css';
import '../../css/q/q8hrzrbjh.css';
import '../../css/f/fp3ltsh0v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ynl-19bec"/><path class="q8hrzrbjh"/><path class="fp3ltsh0v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mobile-broken"} {...others} />);
}

export default Component;
