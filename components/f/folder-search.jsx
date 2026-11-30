import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/il65nobmy.css';
import '../../css/x/xv6ekfb5h.css';
import '../../css/v/vnai3cwxg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="il65nobmy"/><path class="xv6ekfb5h"/><path class="vnai3cwxg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-search"} {...others} />);
}

export default Component;
