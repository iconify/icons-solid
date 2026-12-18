import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t41i-sbwx.css';
import '../../css/a/a9ovoybda.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t41i-sbwx"/><rect class="a9ovoybda"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ice-hockey"} {...others} />);
}

export default Component;
