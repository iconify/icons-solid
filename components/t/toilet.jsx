import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ubdrwub7n.css';
import '../../css/b/brwow5e2u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ubdrwub7n"/><path class="brwow5e2u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:toilet"} {...others} />);
}

export default Component;
