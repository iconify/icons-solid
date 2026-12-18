import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/u29411bfd.css';
import '../../css/h/h89kpttnv.css';
import '../../css/g/gdfj-7bee.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="u29411bfd"/><path class="h89kpttnv"/><path class="gdfj-7bee"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:smartphone-charging"} {...others} />);
}

export default Component;
