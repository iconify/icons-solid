import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q6j6feh9p.css';
import '../../css/x/x54flmb9c.css';
import '../../css/m/m01dvlbvj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="q6j6feh9p"/><path class="x54flmb9c"/><path class="m01dvlbvj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:locate-fixed"} {...others} />);
}

export default Component;
