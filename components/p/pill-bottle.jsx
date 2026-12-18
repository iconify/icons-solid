import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wvhw-9ben.css';
import '../../css/f/fw6yvccdg.css';
import '../../css/d/d2stz4bqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wvhw-9ben"/><path class="fw6yvccdg"/><path class="d2stz4bqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pill-bottle"} {...others} />);
}

export default Component;
