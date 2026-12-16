import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/z/zl7r3bbpn.css';
import '../../css/a/a4xbf6blg.css';
import '../../css/f/fiknhccgj.css';
import '../../css/n/n724vmbrw.css';
import '../../css/v/vqlz180jo.css';
import '../../css/m/mzgwfobzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow zl7r3bbpn"/><path class="a4xbf6blg"/><path class="fiknhccgj"/><path class="n724vmbrw"/><path class="vqlz180jo wm-shine"/><path class="mzgwfobzq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:postcard"} {...others} />);
}

export default Component;
