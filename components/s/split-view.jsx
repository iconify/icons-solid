import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ie6h12lek.css';
import '../../css/t/tsomgudaw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ie6h12lek"/><rect class="tsomgudaw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:split-view"} {...others} />);
}

export default Component;
