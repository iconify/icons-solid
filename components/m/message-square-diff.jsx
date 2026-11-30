import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vzib0mbpa.css';
import '../../css/x/xxw4nobcn.css';
import '../../css/i/imlzuyb1o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vzib0mbpa"/><path class="xxw4nobcn"/><path class="imlzuyb1o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-square-diff"} {...others} />);
}

export default Component;
