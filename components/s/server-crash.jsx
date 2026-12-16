import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/f/fe2zcnbpb.css';
import '../../css/h/hwrr8mv6x.css';
import '../../css/m/mkqfnpx8z.css';
import '../../css/x/xg9bdkbxp.css';
import '../../css/q/qt74twlty.css';
import '../../css/f/f_1aj7bjp.css';
import '../../css/r/rb-18bbgh.css';
import '../../css/q/qw0yjnbqx.css';
import '../../css/v/v58hby3rh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="fe2zcnbpb wm-shadow"/><path class="hwrr8mv6x"/><path class="mkqfnpx8z"/><path class="xg9bdkbxp"/><path class="qt74twlty wm-shine"/><path class="f_1aj7bjp wm-s"/><path class="rb-18bbgh wm-s"/><path class="qw0yjnbqx wm-s"/><path class="v58hby3rh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:server-crash"} {...others} />);
}

export default Component;
