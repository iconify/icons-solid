import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uoukwf_tw.css';
import '../../css/l/lgxvgswlu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uoukwf_tw"/><path class="lgxvgswlu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:locate"} {...others} />);
}

export default Component;
