import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mx1kezbwh.css';
import '../../css/m/moc8q4baj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mx1kezbwh"/><path class="moc8q4baj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:edit-square"} {...others} />);
}

export default Component;
