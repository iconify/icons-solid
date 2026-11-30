import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gv5hwowpm.css';
import '../../css/p/pbku1cbmf.css';
import '../../css/w/wxnni2bny.css';
import '../../css/s/sw04oac7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gv5hwowpm"/><path class="pbku1cbmf"/><path class="wxnni2bny"/><path class="sw04oac7x"/><path class="pbku1cbmf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pill-bottle-duotone"} {...others} />);
}

export default Component;
