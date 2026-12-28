import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/czej1bbdc.css';
import '../../css/h/hnb_oobsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="czej1bbdc"/><path class="hnb_oobsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:waves-3-up"} {...others} />);
}

export default Component;
