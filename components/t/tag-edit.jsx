import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/piw69hbfd.css';
import '../../css/n/nyl59rfbs.css';
import '../../css/q/qttokbh9s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="piw69hbfd"/><circle class="nyl59rfbs"/><path class="qttokbh9s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tag-edit"} {...others} />);
}

export default Component;
