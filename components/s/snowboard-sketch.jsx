import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/szh-tkrtn.css';
import '../../css/s/so5j3romr.css';
import '../../css/a/atb7ajbxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="szh-tkrtn"/><path class="so5j3romr wm-k"/><path class="atb7ajbxt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:snowboard-sketch"} {...others} />);
}

export default Component;
