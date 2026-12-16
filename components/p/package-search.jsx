import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zpqqb8ipv.css';
import '../../css/x/x83906r1s.css';
import '../../css/l/lc82bb9rd.css';
import '../../css/o/obq-skfia.css';
import '../../css/e/eolmceb9s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-k zpqqb8ipv"/><path class="wm-s x83906r1s"/><path class="lc82bb9rd"/><path class="obq-skfia"/><path class="eolmceb9s wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:package-search"} {...others} />);
}

export default Component;
