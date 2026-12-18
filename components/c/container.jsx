import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lgj0nhbim.css';
import '../../css/d/dvt7o1bcw.css';
import '../../css/t/tyl8oxd0n.css';
import '../../css/v/vpvqwixzg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lgj0nhbim"/><path class="dvt7o1bcw"/><path class="tyl8oxd0n"/><path class="vpvqwixzg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:container"} {...others} />);
}

export default Component;
