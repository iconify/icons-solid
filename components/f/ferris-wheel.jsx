import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/m9fibmbfk.css';
import '../../css/f/ffx_1kbdn.css';
import '../../css/o/onq-40wby.css';
import '../../css/u/u6gpuyurm.css';
import '../../css/a/afcsdbbqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="m9fibmbfk wm-shadow"/><path class="ffx_1kbdn wm-shadow"/><path class="onq-40wby"/><path class="u6gpuyurm"/><path class="afcsdbbqn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:ferris-wheel"} {...others} />);
}

export default Component;
