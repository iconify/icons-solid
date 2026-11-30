import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p4wjjh45c.css';
import '../../css/r/rs-5_gnrn.css';
import '../../css/h/hner7cc6a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p4wjjh45c"/><path class="rs-5_gnrn"/><path class="hner7cc6a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:waves"} {...others} />);
}

export default Component;
