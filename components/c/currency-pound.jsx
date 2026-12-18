import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mcdk4ybke.css';
import '../../css/s/sx1atw83f.css';
import '../../css/m/m25qnx49p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mcdk4ybke"/><path class="sx1atw83f"/><path class="m25qnx49p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:currency-pound"} {...others} />);
}

export default Component;
