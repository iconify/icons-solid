import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vam8mzafn.css';
import '../../css/i/irpckzbpp.css';
import '../../css/y/yqqzgsbhi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vam8mzafn"/><path class="irpckzbpp"/><path class="yqqzgsbhi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:split"} {...others} />);
}

export default Component;
