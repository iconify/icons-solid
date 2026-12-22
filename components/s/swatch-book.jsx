import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mreuc5brh.css';
import '../../css/w/w63aelb5i.css';
import '../../css/p/pfjv3r7kf.css';
import '../../css/d/d10x6-bzx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="mreuc5brh"/><path class="w63aelb5i"/><path class="pfjv3r7kf"/><path class="d10x6-bzx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:swatch-book"} {...others} />);
}

export default Component;
