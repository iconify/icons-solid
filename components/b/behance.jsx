import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/od57ekkrh.css';
import '../../css/m/mdtq_4bpn.css';
import '../../css/x/xvj84odry.css';
import '../../css/d/dc2tisyra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="od57ekkrh"/><path class="mdtq_4bpn"/><path class="xvj84odry"/><path class="dc2tisyra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:behance"} {...others} />);
}

export default Component;
