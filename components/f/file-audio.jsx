import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ls7ujjblf.css';
import '../../css/y/y48v1sb4p.css';
import '../../css/m/m2ruw_g4d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ls7ujjblf"/><path class="y48v1sb4p"/><path class="m2ruw_g4d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-audio"} {...others} />);
}

export default Component;
