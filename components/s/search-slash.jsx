import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d7n_wzkrt.css';
import '../../css/l/l9ncz-1ob.css';
import '../../css/d/d5swhkwkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="d7n_wzkrt"/><path class="l9ncz-1ob"/><path class="d5swhkwkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:search-slash"} {...others} />);
}

export default Component;
