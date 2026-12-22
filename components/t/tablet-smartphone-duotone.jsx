import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zurffob_y.css';
import '../../css/i/inw4cjbbm.css';
import '../../css/d/da_zv7gol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zurffob_y"/><path class="inw4cjbbm"/><path class="da_zv7gol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:tablet-smartphone-duotone"} {...others} />);
}

export default Component;
