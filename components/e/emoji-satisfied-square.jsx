import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f3zdtwbop.css';
import '../../css/u/urn8b-bcc.css';
import '../../css/m/m5qizqblo.css';
import '../../css/y/yl6o83_mn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="f3zdtwbop"/><path class="urn8b-bcc"/><path class="m5qizqblo"/><path class="yl6o83_mn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-satisfied-square"} {...others} />);
}

export default Component;
