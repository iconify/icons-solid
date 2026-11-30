import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nhk0b1b0w.css';
import '../../css/g/gn053va1s.css';
import '../../css/t/tg4d0pdhj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nhk0b1b0w"/><path class="gn053va1s"/><path class="tg4d0pdhj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:unfold-horizontal"} {...others} />);
}

export default Component;
