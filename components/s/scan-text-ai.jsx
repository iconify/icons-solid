import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/w/wi9gkfgsg.css';
import '../../css/m/mljrf2bga.css';
import '../../css/c/cfkpm5bpy.css';
import '../../css/d/dchx5objh.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="wi9gkfgsg"/></g><g mask="url(#SVG4cLVzcXH)"><path class="mljrf2bga"/></g><g mask="url(#SVG4cLVzcXH)"><path class="cfkpm5bpy"/></g><g mask="url(#SVG4cLVzcXH)"><path class="dchx5objh"/></g><path class="qeb0icuyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scan-text-ai"} {...others} />);
}

export default Component;
