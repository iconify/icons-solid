import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g8b03gxgd.css';
import '../../css/i/iujjribmd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="g8b03gxgd"/><circle class="iujjribmd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:smartphone-music"} {...others} />);
}

export default Component;
