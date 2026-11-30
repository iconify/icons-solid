import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xxnq65bxe.css';
import '../../css/a/a6wshnb8m.css';
import '../../css/k/krqht3r0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xxnq65bxe"/><path class="a6wshnb8m"/><path class="krqht3r0g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tree"} {...others} />);
}

export default Component;
