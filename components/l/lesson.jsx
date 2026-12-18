import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lrwj3hbyy.css';
import '../../css/o/otl60ic-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="lrwj3hbyy"/><path class="otl60ic-p"/><line x1="3" x2="17" y1="17" y2="17"/><line x1="3" x2="11" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lesson"} {...others} />);
}

export default Component;
