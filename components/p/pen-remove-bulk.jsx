import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rcmyl6ycc.css';
import '../../css/i/ijh4i6bzd.css';
import '../../css/m/m4h8lnofo.css';
import '../../css/h/hjvrocclz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rcmyl6ycc"/><path class="ijh4i6bzd"/><path class="m4h8lnofo"/><path class="hjvrocclz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pen-remove-bulk"} {...others} />);
}

export default Component;
