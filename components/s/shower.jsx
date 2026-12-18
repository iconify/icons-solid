import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t2adjnb_f.css';
import '../../css/e/ephfu35mi.css';
import '../../css/l/lyblt1wws.css';
import '../../css/s/s8_imqbfv.css';
import '../../css/r/rmkum1-yh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="t2adjnb_f"/><path class="ephfu35mi"/><path class="lyblt1wws"/><path class="s8_imqbfv"/><path class="rmkum1-yh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shower"} {...others} />);
}

export default Component;
