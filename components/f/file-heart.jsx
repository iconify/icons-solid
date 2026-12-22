import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/d/d6d8amx1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="d6d8amx1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-heart"} {...others} />);
}

export default Component;
