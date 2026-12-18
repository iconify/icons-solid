import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y1cwt6k7f.css';
import '../../css/z/z-b9c9wdn.css';
import '../../css/w/wdomd2bmg.css';
import '../../css/o/oebawzvnb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y1cwt6k7f"/><path class="z-b9c9wdn"/><path class="wdomd2bmg"/><path class="oebawzvnb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chart-network"} {...others} />);
}

export default Component;
