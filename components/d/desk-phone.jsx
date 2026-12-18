import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-84ovkbu.css';
import '../../css/s/slog7eb0l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h-84ovkbu"/><circle class="slog7eb0l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:desk-phone"} {...others} />);
}

export default Component;
