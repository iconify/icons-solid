import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y2z_6rbfi.css';
import '../../css/x/xf49asb0x.css';
import '../../css/a/amkl5zr8q.css';
import '../../css/f/fu40c4b0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y2z_6rbfi"/><path class="xf49asb0x"/><path class="amkl5zr8q"/><path class="fu40c4b0m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:contact-round"} {...others} />);
}

export default Component;
