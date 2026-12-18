import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kdh5ezb-a.css';
import '../../css/o/ons53cb4g.css';
import '../../css/e/ez-0vibuq.css';
import '../../css/h/hzts-rb0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kdh5ezb-a"/><circle class="ons53cb4g"/><circle class="ez-0vibuq"/><circle class="hzts-rb0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:banknote"} {...others} />);
}

export default Component;
