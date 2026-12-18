import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cx2z7cccz.css';
import '../../css/e/ez-0vibuq.css';
import '../../css/h/hzts-rb0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cx2z7cccz"/><circle class="ez-0vibuq"/><circle class="hzts-rb0q"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:banknote-off"} {...others} />);
}

export default Component;
