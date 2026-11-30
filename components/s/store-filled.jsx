import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h8iqrm1xa.css';
import '../../css/i/i9srlfber.css';
import '../../css/u/ukv68377l.css';
import '../../css/e/ein4b3bvy.css';
import '../../css/h/h5z3brl0k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h8iqrm1xa"/><path class="i9srlfber"/><path class="ukv68377l"/><path class="ein4b3bvy"/><path class="h5z3brl0k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:store-filled"} {...others} />);
}

export default Component;
