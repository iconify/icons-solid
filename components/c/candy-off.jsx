import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pf6dz3bot.css';
import '../../css/i/i94a5bu7c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pf6dz3bot"/><path class="i94a5bu7c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:candy-off"} {...others} />);
}

export default Component;
