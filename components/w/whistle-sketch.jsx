import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c_btpcqml.css';
import '../../css/t/tp9m2bbhk.css';
import '../../css/c/cpeig5bry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="c_btpcqml"/><path class="tp9m2bbhk wm-k"/><path class="cpeig5bry wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:whistle-sketch"} {...others} />);
}

export default Component;
