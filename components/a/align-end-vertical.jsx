import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/apc20z81b.css';
import '../../css/n/nthe9xh3p.css';
import '../../css/y/yxkf2hbcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="apc20z81b"/><path class="nthe9xh3p"/><path class="yxkf2hbcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-end-vertical"} {...others} />);
}

export default Component;
