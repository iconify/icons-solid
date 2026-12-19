import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/f/fjeljebju.css';
import '../../css/n/nx7pc6bnh.css';
import '../../css/p/pjw5klbkg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uwx98z57t"/><path class="fjeljebju"/><path class="nx7pc6bnh"/><path class="pjw5klbkg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receive-square-2-broken"} {...others} />);
}

export default Component;
