import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tksvyubxo.css';
import '../../css/u/ujjvotbak.css';
import '../../css/b/bwt9ecb2c.css';
import '../../css/m/m31b4hb_n.css';
import '../../css/b/br19b_b6m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="tksvyubxo"/><path class="ujjvotbak wm-shadow"/><path class="bwt9ecb2c"/><path class="m31b4hb_n"/><path class="br19b_b6m wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:squirrel-engrave"} {...others} />);
}

export default Component;
