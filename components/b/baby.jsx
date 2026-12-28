import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gw2ikz6fh.css';
import '../../css/n/n29orka1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gw2ikz6fh"/><path class="n29orka1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:baby"} {...others} />);
}

export default Component;
