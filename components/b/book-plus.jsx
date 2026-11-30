import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d_-ds_y3k.css';
import '../../css/s/sn2u_y__o.css';
import '../../css/i/idia3yrow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="d_-ds_y3k"/><path class="sn2u_y__o"/><path class="idia3yrow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:book-plus"} {...others} />);
}

export default Component;
