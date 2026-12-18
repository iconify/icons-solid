import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jouqgratb.css';
import '../../css/u/ukvmc8bfw.css';
import '../../css/n/nk6tn3bmk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jouqgratb"/><circle class="ukvmc8bfw"/><circle class="nk6tn3bmk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:speaker"} {...others} />);
}

export default Component;
