import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q6j6feh9p.css';
import '../../css/p/pk6-i4wrd.css';
import '../../css/e/e41tetbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="q6j6feh9p"/><path class="pk6-i4wrd"/><path class="e41tetbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ship-wheel"} {...others} />);
}

export default Component;
