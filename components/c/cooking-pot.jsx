import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m8usakxei.css';
import '../../css/a/arfwosbro.css';
import '../../css/g/gj4xbln1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m8usakxei"/><path class="arfwosbro"/><path class="gj4xbln1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cooking-pot"} {...others} />);
}

export default Component;
