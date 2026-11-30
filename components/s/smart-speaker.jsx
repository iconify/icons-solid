import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h0j3z-_az.css';
import '../../css/a/asc1rybzx.css';
import '../../css/x/x2fl_2yag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="h0j3z-_az"/><path class="asc1rybzx"/><path class="x2fl_2yag"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:smart-speaker"} {...others} />);
}

export default Component;
