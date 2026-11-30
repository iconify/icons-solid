import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wqwar8b3d.css';
import '../../css/n/nfbmwlajq.css';
import '../../css/h/hsqxze55s.css';
import '../../css/y/yc6c2iaao.css';
import '../../css/q/qztc20kzi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wqwar8b3d"/><path class="nfbmwlajq"/><path class="hsqxze55s"/><path class="yc6c2iaao"/><path class="qztc20kzi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:spray-can"} {...others} />);
}

export default Component;
