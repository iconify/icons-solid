import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/ke8rfr9ik.css';
import '../../css/s/sn2u_y__o.css';
import '../../css/x/xo2t0-a6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ke8rfr9ik"/><path class="sn2u_y__o"/><path class="xo2t0-a6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-minus"} {...others} />);
}

export default Component;
