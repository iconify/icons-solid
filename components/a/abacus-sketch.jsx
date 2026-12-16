import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t4f2o_mvc.css';
import '../../css/n/n9warlb9r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="t4f2o_mvc"/><path class="n9warlb9r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:abacus-sketch"} {...others} />);
}

export default Component;
