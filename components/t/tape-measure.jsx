import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ktny-ozoh.css';
import '../../css/e/e8rogbysh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ktny-ozoh"/><circle class="e8rogbysh"/><line x1="17" x2="21" y1="18.5" y2="18.5"/><line x1="21" x2="21" y1="16" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tape-measure"} {...others} />);
}

export default Component;
