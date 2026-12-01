import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fg2cxxbkk.css';
import '../../css/i/isu7h-bmz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fg2cxxbkk"/><circle class="isu7h-bmz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:person-sitting"} {...others} />);
}

export default Component;
