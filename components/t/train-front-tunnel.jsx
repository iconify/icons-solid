import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yr3o54bak.css';
import '../../css/f/fl4k0dbhr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yr3o54bak"/><path class="fl4k0dbhr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:train-front-tunnel"} {...others} />);
}

export default Component;
