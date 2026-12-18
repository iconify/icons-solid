import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bfpqbeifj.css';
import '../../css/x/x8e4zz6id.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bfpqbeifj"/><circle class="x8e4zz6id"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rocking-horse"} {...others} />);
}

export default Component;
