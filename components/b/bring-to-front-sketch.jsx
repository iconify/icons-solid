import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fk3tqbems.css';
import '../../css/o/oy0vnab4e.css';
import '../../css/s/syf9s9bem.css';
import '../../css/x/xgc3ngqoz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="fk3tqbems"/><path class="oy0vnab4e wm-a"/><path class="syf9s9bem wm-k"/><path class="wm-a xgc3ngqoz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bring-to-front-sketch"} {...others} />);
}

export default Component;
