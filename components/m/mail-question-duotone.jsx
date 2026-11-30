import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v-qj5ccgd.css';
import '../../css/m/mpi_5qvrd.css';
import '../../css/i/iq4utue0x.css';
import '../../css/k/kji1j2n3z.css';
import '../../css/k/k9x1wwxmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v-qj5ccgd"/><path class="mpi_5qvrd"/><path class="iq4utue0x"/><path class="kji1j2n3z"/><path class="k9x1wwxmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-question-duotone"} {...others} />);
}

export default Component;
