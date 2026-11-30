import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iflhnubeg.css';
import '../../css/w/whl4dtb6n.css';
import '../../css/f/f1v0jdepg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="iflhnubeg"/><path class="whl4dtb6n"/><path class="f1v0jdepg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cooking-pot"} {...others} />);
}

export default Component;
