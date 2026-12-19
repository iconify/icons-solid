import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gsmpurb7f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v0kzfyewf.css';
import '../../css/x/xmc5dccxv.css';
import '../../css/p/p7_tnxbua.css';
import '../../css/u/urc4w_z4t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gsmpurb7f secondary"/><g class="dt0cm9dhy primary"><path class="v0kzfyewf"/><path class="xmc5dccxv"/><path class="p7_tnxbua"/><path class="urc4w_z4t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:circuit-junction-duo"} {...others} />);
}

export default Component;
