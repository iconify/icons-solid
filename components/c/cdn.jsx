import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vs3uacbrj.css';
import '../../css/j/jrq0hb9ol.css';
import '../../css/r/rz4fvouoq.css';
import '../../css/r/rqq77ccwj.css';
import '../../css/e/e-9cqkwjl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vs3uacbrj"/><line x1="12" x2="12" y1="11" y2="16.75"/><path class="jrq0hb9ol"/><circle class="rz4fvouoq"/><circle class="rqq77ccwj"/><circle class="e-9cqkwjl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cdn"} {...others} />);
}

export default Component;
