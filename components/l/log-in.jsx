import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s4iiljbll.css';
import '../../css/i/i1l25sbcy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s4iiljbll"/><path class="i1l25sbcy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:log-in"} {...others} />);
}

export default Component;
