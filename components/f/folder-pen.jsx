import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/vmdjclb3p.css';
import '../../css/g/gum8y9rgr.css';
import '../../css/n/ndf-j4bao.css';
import '../../css/k/k4va3hsld.css';
import '../../css/h/hzydk-5qh.css';
import '../../css/w/wzvhmy31s.css';
import '../../css/z/zldnuxuhh.css';
import '../../css/r/r2hmiprhp.css';
import '../../css/a/a3otsj51v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="vmdjclb3p wm-shadow"/><path class="gum8y9rgr"/><path class="ndf-j4bao"/><path class="k4va3hsld"/><path class="hzydk-5qh"/><path class="wm-s wzvhmy31s"/><path class="wm-s zldnuxuhh"/><path class="r2hmiprhp"/><path class="a3otsj51v wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:folder-pen"} {...others} />);
}

export default Component;
