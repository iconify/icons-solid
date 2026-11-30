import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/exotgb71o.css';
import '../../css/p/pw8kx4-lw.css';
import '../../css/o/oi-q4pbmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="exotgb71o"/><path class="pw8kx4-lw"/><path class="oi-q4pbmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:hole-duotone"} {...others} />);
}

export default Component;
