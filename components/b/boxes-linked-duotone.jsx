import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t629rv5wv.css';
import '../../css/x/xkqxx1dfm.css';
import '../../css/h/h6spgyzbh.css';
import '../../css/j/jkyyojjtm.css';
import '../../css/a/anz3d5a6a.css';
import '../../css/j/jze123mlz.css';
import '../../css/a/an_vsc8gh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t629rv5wv"/><path class="xkqxx1dfm"/><path class="h6spgyzbh"/><path class="jkyyojjtm"/><path class="t629rv5wv"/><path class="anz3d5a6a"/><path class="jze123mlz"/><path class="xkqxx1dfm"/><path class="an_vsc8gh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:boxes-linked-duotone"} {...others} />);
}

export default Component;
