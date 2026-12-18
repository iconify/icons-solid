import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/m/ms24x8bju.css';
import '../../css/h/heo64ib6p.css';
import '../../css/j/j18sybczn.css';
import '../../css/u/uwwj1mbot.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="ms24x8bju"/><path class="heo64ib6p"/><path class="j18sybczn"/><path class="uwwj1mbot"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:discount-circle"} {...others} />);
}

export default Component;
