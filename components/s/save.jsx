import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c_wjrmb7j.css';
import '../../css/d/dxsvod0hy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c_wjrmb7j"/><path class="dxsvod0hy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:save"} {...others} />);
}

export default Component;
