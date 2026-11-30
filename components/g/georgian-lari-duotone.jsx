import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lvaix34sp.css';
import '../../css/f/fmiwzdbsl.css';
import '../../css/j/ji3pwiwyt.css';
import '../../css/v/v9u0cjutd.css';
import '../../css/f/fcd7cdbqe.css';
import '../../css/d/du1ca8xbl.css';
import '../../css/l/lio6fyirw.css';
import '../../css/u/ui32hib9b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lvaix34sp"/><path class="fmiwzdbsl"/><path class="ji3pwiwyt"/><path class="v9u0cjutd"/><path class="fcd7cdbqe"/><path class="du1ca8xbl"/><path class="lio6fyirw"/><path class="ui32hib9b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:georgian-lari-duotone"} {...others} />);
}

export default Component;
