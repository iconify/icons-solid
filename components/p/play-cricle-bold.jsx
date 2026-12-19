import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pd4nz_bto.css';
import '../../css/a/al369cbbk.css';
import '../../css/h/hwhaatw1f.css';
import '../../css/x/xdn17rl-m.css';
import '../../css/z/za8ptzb9i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pd4nz_bto"/><path class="al369cbbk"/><path class="hwhaatw1f"/><path class="xdn17rl-m"/><path class="za8ptzb9i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-cricle-bold"} {...others} />);
}

export default Component;
