import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/g/gteu0y5de.css';
import '../../css/i/ias85bb7o.css';
import '../../css/n/ngsx-6byt.css';
import '../../css/n/nlyl9hbql.css';
import '../../css/t/t9evmobvp.css';
import '../../css/e/eazwqjbvf.css';
import '../../css/v/vyyk55obg.css';
import '../../css/u/uubpn-45c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="gteu0y5de wm-shadow"/><path class="ias85bb7o"/><path class="ngsx-6byt"/><path class="nlyl9hbql"/><path class="t9evmobvp"/><path class="eazwqjbvf"/><path class="vyyk55obg wm-shine"/><path class="uubpn-45c wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:cake-slice"} {...others} />);
}

export default Component;
